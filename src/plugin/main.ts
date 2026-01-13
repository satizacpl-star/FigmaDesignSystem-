import { UI_HEIGHT, UI_WIDTH } from "../shared/constants";
import { onUiMessage, postToUi } from "./messaging/bridge";
import type { UiToPlugin } from "./messaging/schema";
import { toErrorMessage } from "./utils/error";
import { assertNever } from "./utils/guard";
import { syncTokens } from "./commands/syncTokens";
import { auditComponents } from "./commands/auditComponents";

figma.showUI(__html__, { width: UI_WIDTH, height: UI_HEIGHT });

postToUi({ type: "PROGRESS", message: "Plugin started." });

onUiMessage(async (msg: UiToPlugin) => {
  try {
    switch (msg.type) {
      case "PING": {
        postToUi({ type: "PONG", requestId: msg.requestId });
        return;
      }
      case "SYNC_TOKENS": {
        postToUi({ type: "PROGRESS", message: "Syncing tokens..." });
        const data = await syncTokens(msg.tokens);
        postToUi({ type: "RESULT", requestId: msg.requestId, ok: true, data });
        return;
      }
      case "RUN_AUDIT": {
        postToUi({ type: "PROGRESS", message: "Running audit..." });
        const data = await auditComponents();
        postToUi({ type: "RESULT", requestId: msg.requestId, ok: true, data });
        return;
      }
      default:
        assertNever(msg);
    }
  } catch (err) {
    postToUi({ type: "RESULT", requestId: (msg as any).requestId ?? "unknown", ok: false, error: toErrorMessage(err) });
  }
});
