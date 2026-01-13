import type { DesignToken } from "../../shared/types";

export const upsertLegacyStylesFromTokens = async (_tokens: DesignToken[]) => {
  // TODO: legacy style support (paint/text/effect) when variables not available
  return { created: 0, updated: 0 };
};
