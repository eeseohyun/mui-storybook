export type PlaygroundRun = {
  kind: 'mui-playground-run';
  exportName: string;
  modules: Record<string, string>;
  globals: { mode: 'light' | 'dark'; compact: boolean };
};
