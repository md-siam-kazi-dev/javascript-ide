"use client";

import { useTheme } from "next-themes";
import { useCallback } from "react";
import Editor, { type OnMount, type BeforeMount } from "@monaco-editor/react";
import type { editor } from "monaco-editor";

type CodeEditorProps = {
  value: string;
  onChange: (value: string) => void;
  onRun: () => void;
};

const DEFAULT_OPTIONS: editor.IStandaloneEditorConstructionOptions = {
  fontSize: 14,
  fontFamily:
    "var(--font-geist-mono), ui-monospace, SFMono-Regular, Menlo, monospace",
  minimap: { enabled: false },
  lineNumbers: "on",
  wordWrap: "on",
  tabSize: 2,
  scrollBeyondLastLine: false,
  automaticLayout: true,
  renderLineHighlight: "line",
  smoothScrolling: true,
  padding: { top: 12, bottom: 12 },
  // No suggestions / autocomplete of any kind
  quickSuggestions: false,
  suggestOnTriggerCharacters: false,
  acceptSuggestionOnEnter: "off",
  tabCompletion: "off",
  wordBasedSuggestions: "off",
  inlineSuggest: { enabled: false },
  parameterHints: { enabled: false },
  codeLens: false,
  occurrencesHighlight: "off",
  // Automatic bracket & quote insertion with cursor between the pair
  autoClosingBrackets: "always",
  autoClosingQuotes: "always",
  autoClosingOvertype: "always",
  autoIndent: "advanced",
  matchBrackets: "always",
  bracketPairColorization: { enabled: false },
};

const handleBeforeMount: BeforeMount = (monaco) => {
  monaco.editor.defineTheme("playground-light", {
    base: "vs",
    inherit: true,
    rules: [
      { token: "comment", foreground: "71717a", fontStyle: "italic" },
      { token: "keyword", foreground: "7c3aed" },
      { token: "string", foreground: "16a34a" },
      { token: "number", foreground: "ea580c" },
      { token: "type", foreground: "0e7490" },
      { token: "identifier", foreground: "09090b" },
      { token: "delimiter", foreground: "3f3f46" },
    ],
    colors: {
      "editor.background": "#ffffff",
      "editor.lineHighlightBackground": "#f4f4f5",
      "editorLineNumber.foreground": "#a1a1aa",
      "editorLineNumber.activeForeground": "#52525b",
    },
  });

  monaco.editor.defineTheme("playground-dark", {
    base: "vs-dark",
    inherit: true,
    rules: [
      { token: "comment", foreground: "71717a", fontStyle: "italic" },
      { token: "keyword", foreground: "c4b5fd" },
      { token: "string", foreground: "86efac" },
      { token: "number", foreground: "fdba74" },
      { token: "type", foreground: "67e8f9" },
      { token: "identifier", foreground: "fafafa" },
      { token: "delimiter", foreground: "d4d4d8" },
    ],
    colors: {
      "editor.background": "#0c0c0e",
      "editor.lineHighlightBackground": "#1c1c1f",
      "editorLineNumber.foreground": "#52525b",
      "editorLineNumber.activeForeground": "#a1a1aa",
    },
  });

  // JavaScript defaults: no extra type libs, keep it lightweight.
  // Diagnostics are fully disabled — no red underlines/squiggles for errors,
  // since this playground targets interviews where code may be incomplete.
  monaco.languages.typescript.javascriptDefaults.setCompilerOptions({
    allowNonTsExtensions: true,
    noSemanticValidation: true,
    noSyntaxValidation: true,
  });
  monaco.languages.typescript.javascriptDefaults.setDiagnosticsOptions({
    noSemanticValidation: true,
    noSyntaxValidation: true,
    diagnosticCodesToIgnore: [],
  });
};

export function CodeEditor({ value, onChange, onRun }: CodeEditorProps) {
  const { resolvedTheme } = useTheme();

  const handleMount: OnMount = useCallback(
    (editorInstance, monaco) => {
      editorInstance.addCommand(
        monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter,
        onRun,
      );
    },
    [onRun],
  );

  return (
    <div className="h-full w-full">
      <Editor
        height="100%"
        defaultLanguage="javascript"
        language="javascript"
        theme={resolvedTheme === "dark" ? "playground-dark" : "playground-light"}
        value={value}
        onChange={(v) => onChange(v ?? "")}
        beforeMount={handleBeforeMount}
        onMount={handleMount}
        options={DEFAULT_OPTIONS}
        loading={
          <div className="flex h-full items-center justify-center text-sm text-[var(--muted-foreground)]">
            Loading editor…
          </div>
        }
      />
    </div>
  );
}
