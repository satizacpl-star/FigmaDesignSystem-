export type TokenType = "color" | "number" | "string";

export type DesignToken = {
  id: string;
  name: string;
  type: TokenType;
  value: string | number;
  description?: string;
};

export type PluginResult<T> = { ok: true; data: T } | { ok: false; error: string };
