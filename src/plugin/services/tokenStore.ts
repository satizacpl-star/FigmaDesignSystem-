import type { DesignToken } from "../../shared/types";

const KEY = "design_tokens_v1";

export const saveTokens = async (tokens: DesignToken[]) => {
  await figma.clientStorage.setAsync(KEY, tokens);
};

export const loadTokens = async (): Promise<DesignToken[]> => {
  const v = await figma.clientStorage.getAsync(KEY);
  return Array.isArray(v) ? (v as DesignToken[]) : [];
};
