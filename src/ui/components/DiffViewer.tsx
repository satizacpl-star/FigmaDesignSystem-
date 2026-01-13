import React from "react";

export function DiffViewer({ value }: { value: unknown }) {
  return (
    <div className="card">
      <div className="muted">Last Result</div>
      <pre>{JSON.stringify(value, null, 2)}</pre>
    </div>
  );
}
