import React, { useEffect, useMemo, useReducer, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles/ui.css";

import { createClient } from "./messaging/client";
import type { PluginToUi } from "../plugin/messaging/schema";
import { uid } from "./state/queries";
import { initialState, type AppState } from "./state/store";

import { Home } from "./pages/Home";
import { Tokens, sampleTokens } from "./pages/Tokens";
import { Variables } from "./pages/Variables";
import { Components } from "./pages/Components";
import { Audit } from "./pages/Audit";
import { ProgressLog } from "./components/ProgressLog";
import { DiffViewer } from "./components/DiffViewer";

type Page = "home" | "tokens" | "variables" | "components" | "audit";

type Action =
  | { type: "LOG"; line: string }
  | { type: "RESULT"; value: unknown };

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "LOG":
      return { ...state, log: [...state.log, action.line].slice(-200) };
    case "RESULT":
      return { ...state, lastResult: action.value };
    default:
      return state;
  }
}

function App() {
  const client = useMemo(() => createClient(), []);
  const [state, dispatch] = useReducer(reducer, initialState);
  const [page, setPage] = useState<Page>("home");

  useEffect(() => {
    return client.on((msg: PluginToUi) => {
      if (msg.type === "PROGRESS") dispatch({ type: "LOG", line: msg.message });
      if (msg.type === "RESULT") {
        dispatch({ type: "LOG", line: msg.ok ? "✅ Done" : `❌ ${msg.error}` });
        if (msg.ok) dispatch({ type: "RESULT", value: msg.data });
      }
    });
  }, [client]);

  const ping = () => client.send({ type: "PING", requestId: uid() });
  const sync = () => client.send({ type: "SYNC_TOKENS", requestId: uid(), tokens: sampleTokens });
  const runAudit = () => client.send({ type: "RUN_AUDIT", requestId: uid() });

  return (
    <div className="col">
      <div className="row">
        <button onClick={() => setPage("home")}>Home</button>
        <button onClick={() => setPage("tokens")}>Tokens</button>
        <button onClick={() => setPage("variables")}>Variables</button>
        <button onClick={() => setPage("components")}>Components</button>
        <button onClick={() => setPage("audit")}>Audit</button>
      </div>

      <div className="row">
        <button onClick={ping}>Ping</button>
        <button onClick={sync}>Sync Tokens</button>
        <button onClick={runAudit}>Run Audit</button>
      </div>

      {page === "home" && <Home />}
      {page === "tokens" && <Tokens />}
      {page === "variables" && <Variables />}
      {page === "components" && <Components />}
      {page === "audit" && <Audit />}

      <DiffViewer value={state.lastResult} />
      <ProgressLog lines={state.log} />
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
