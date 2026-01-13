import React from "react";

export function ProgressLog({ lines }: { lines: string[] }) {
  return (
    <div className="card">
      <div className="muted">Log</div>
      <pre>{lines.join("\n")}</pre>
    </div>
  );
}
