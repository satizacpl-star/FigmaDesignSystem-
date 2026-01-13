export const toErrorMessage = (err: unknown): string => {
  if (err instanceof Error) return err.message;
  return typeof err === "string" ? err : JSON.stringify(err);
};
