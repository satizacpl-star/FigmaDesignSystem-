export type AppState = {
  log: string[];
  lastResult: unknown | null;
};

export const initialState: AppState = {
  log: [],
  lastResult: null,
};
