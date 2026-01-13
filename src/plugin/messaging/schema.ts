import type { DesignToken } from "../../shared/types";

export type UiToPlugin =
  | { type: "PING"; requestId: string }
  | { type: "SYNC_TOKENS"; requestId: string; tokens: DesignToken[] }
  | { type: "RUN_AUDIT"; requestId: string };

export type PluginToUi =
  | { type: "PONG"; requestId: string }
  | { type: "PROGRESS"; message: string }
  | { type: "RESULT"; requestId: string; ok: true; data: unknown }
  | { type: "RESULT"; requestId: string; ok: false; error: string };
