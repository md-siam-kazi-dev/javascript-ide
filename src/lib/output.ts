export type OutputLine = {
  kind: "log" | "error" | "info";
  message: string;
};
