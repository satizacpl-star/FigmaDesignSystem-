import type { DesignToken } from "../../shared/types";

export const parseTokensJson = (raw: unknown): DesignToken[] => {
  if (!raw || typeof raw !== "object") return [];
  // TODO: implement real parsing + validation
  return [];
};
