// Keep this dependency-free by default.
// If you want runtime schema validation, add zod and implement validators here.
export const isNonEmptyString = (v: unknown): v is string => typeof v === "string" && v.trim().length > 0;
