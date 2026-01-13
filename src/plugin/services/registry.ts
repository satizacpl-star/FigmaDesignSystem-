// Maps your token IDs to Figma Variable IDs / Style IDs.
export type Registry = {
  tokenIdToVariableId: Record<string, string>;
};

const KEY = "registry_v1";

export const loadRegistry = async (): Promise<Registry> => {
  const v = await figma.clientStorage.getAsync(KEY);
  if (v && typeof v === "object") return v as Registry;
  return { tokenIdToVariableId: {} };
};

export const saveRegistry = async (reg: Registry) => {
  await figma.clientStorage.setAsync(KEY, reg);
};
