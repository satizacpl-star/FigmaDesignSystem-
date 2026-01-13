import React from "react";
import type { DesignToken } from "../../shared/types";

export function TokenTable({ tokens }: { tokens: DesignToken[] }) {
  return (
    <div className="card">
      <div className="muted">Tokens (sample)</div>
      <pre>{JSON.stringify(tokens, null, 2)}</pre>
    </div>
  );
}
