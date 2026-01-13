import type { DesignToken } from "../../shared/types";

export type TokenDiff = {
  added: DesignToken[];
  removed: DesignToken[];
  changed: Array<{ before: DesignToken; after: DesignToken }>;
};

export const diffTokens = (local: DesignToken[], remote: DesignToken[]): TokenDiff => {
  // TODO: implement stable diff by id
  return { added: [], removed: [], changed: [] };
};
