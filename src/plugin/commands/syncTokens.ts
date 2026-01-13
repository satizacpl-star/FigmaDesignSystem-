import type { DesignToken } from "../../shared/types";
import { saveTokens } from "../services/tokenStore";
import { upsertVariablesFromTokens } from "../figma/variables";
import { upsertLegacyStylesFromTokens } from "../figma/styles";

export const syncTokens = async (tokens: DesignToken[]) => {
  await saveTokens(tokens);
  const vars = await upsertVariablesFromTokens(tokens);
  const styles = await upsertLegacyStylesFromTokens(tokens);
  return { vars, styles };
};
