export const normalizeTokenName = (name: string) =>
  name.trim().replace(/\s+/g, " ").replace(/\//g, " / ");
