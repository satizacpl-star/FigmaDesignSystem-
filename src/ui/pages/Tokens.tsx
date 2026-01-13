import React from "react";
import type { DesignToken } from "../../shared/types";
import { TokenTable } from "../components/TokenTable";

export const sampleTokens: DesignToken[] = [
  { id: "color.primary", name: "Color / Primary", type: "color", value: "#0A84FF" },
  { id: "radius.md", name: "Radius / MD", type: "number", value: 12 },
];

export function Tokens() {
  return <TokenTable tokens={sampleTokens} />;
}
