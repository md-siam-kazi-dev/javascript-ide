"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { OutputLine } from "@/lib/output";
import { CodeEditor } from "@/components/ide/editor";
import { EditorToolbar } from "@/components/ide/editor-toolbar";
import { RunBar } from "@/components/ide/run-bar";
import { OutputPanel } from "@/components/ide/output-panel";

const STORAGE_KEY = "js-playground-code";

const DEFAULT_CODE = `const name = "Siam";
console.log(name);
`;

function loadSavedCode(): string {
  if (typeof window === "undefined") return DEFAULT_CODE;
  return window.localStorage.getItem(STORAGE_KEY) ?? DEFAULT_CODE;
}

const SPLIT_KEY = "js-playground-split";
const MIN_PERCENT = 15;
const MAX_PERCENT = 85;

// First-time visitors get a 50/50 split between editor and output.
function loadSavedSplit(): number {
  if (typeof window === "undefined") return 50;
  const saved = Number(window.localStorage.getItem(SPLIT_KEY));
  if (Number.isFinite(saved) && saved >= MIN_PERCENT && saved <= MAX_PERCENT) {
    return saved;
  }
  return 50;
}


// Script injected into the sandboxed iframe. It intercepts console output and
// runtime errors, then forwards each entry to the parent via postMessage.
//
// IMPORTANT: `__jsPlaygroundDone` is guarded so it is only sent once, and it
// is also scheduled on the iframe's `load` event. This guarantees the parent
// always learns execution has finished — even when the user's code has a
// syntax/parse error (the user <script> never runs, but `load` still fires),
// which previously left the Run button stuck on "Running…".
const RUNNER_SCRIPT = `
(function () {
  var sent = false;
  window.__jsPlaygroundDone = function () {
    if (sent) return;
    sent = true;
    parent.postMessage({ source: "js-playground", kind: "done" }, "*");
  };

  // Safety net for any exit path (syntax errors, uncaught throws, etc.)
  window.addEventListener("load", function () {
    setTimeout(window.__jsPlaygroundDone, 100);
  });

  var send = function (kind, args) {
    var parts = [];
    for (var i = 0; i < args.length; i++) {
      var a = args[i];
      try {
        parts.push(typeof a === "string" ? a : JSON.stringify(a, null, 2));
      } catch (e) {
        parts.push(String(a));
      }
    }
    parent.postMessage(
      { source: "js-playground", kind: kind, message: parts.join(" ") },
      "*"
    );
  };

  ["log", "info", "warn", "error"].forEach(function (method) {
    var original = console[method] ? console[method].bind(console) : function () {};
    console[method] = function () {
      send(method === "error" ? "error" : "log", [].slice.call(arguments));
      original.apply(null, arguments);
    };
  });

  window.onerror = function (message) {
    send("error", [String(message)]);
    return true;
  };

  window.onunhandledrejection = function (event) {
    var reason = event && event.reason ? event.reason : event;
    send("error", ["Unhandled promise rejection: " + String(reason)]);
    return true;
  };
})();
`;


export default function Page() {
  const [code, setCode] = useState<string>(loadSavedCode);
  const [output, setOutput] = useState<OutputLine[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [editorPercent, setEditorPercent] = useState<number>(() =>
    loadSavedSplit(),
  );
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const splitContainerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);


  // Persist code (debounced).
  useEffect(() => {
    const id = window.setTimeout(() => {
      window.localStorage.setItem(STORAGE_KEY, code);
    }, 400);
    return () => window.clearTimeout(id);
  }, [code]);

  // Persist split position (debounced).
  useEffect(() => {
    const id = window.setTimeout(() => {
      window.localStorage.setItem(SPLIT_KEY, String(editorPercent));
    }, 300);
    return () => window.clearTimeout(id);
  }, [editorPercent]);

  // VS Code-style divider dragging: pointer events give unified mouse +
  // touch support. The editor area grows/shrinks as the handle moves.
  const startDragging = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      event.preventDefault();
      setIsDragging(true);
      const container = splitContainerRef.current;
      if (!container) return;

      const move = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        if (rect.height === 0) return;
        const percent = ((e.clientY - rect.top) / rect.height) * 100;
        setEditorPercent(
          Math.min(MAX_PERCENT, Math.max(MIN_PERCENT, percent)),
        );
      };

      const stop = () => {
        setIsDragging(false);
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", stop);
        window.removeEventListener("pointercancel", stop);
      };

      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", stop);
      window.addEventListener("pointercancel", stop);
    },
    [],
  );


  // Listen for messages coming from the execution iframe.
  useEffect(() => {
    function handleMessage(event: MessageEvent) {
      if (event.source !== iframeRef.current?.contentWindow) return;
      const data = event.data as
        | { source?: string; kind?: string; message?: string }
        | undefined;
      if (!data || data.source !== "js-playground") return;

      if (data.kind === "done") {
        setIsRunning(false);
        return;
      }

      setOutput((prev) => [
        ...prev,
        {
          kind: data.kind === "error" ? "error" : "log",
          message: data.message ?? "",
        },
      ]);
    }

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  const run = useCallback(() => {
    if (!code.trim()) {
      setOutput([{ kind: "info", message: "No code to execute." }]);
      setIsRunning(false);
      return;
    }

    const iframe = iframeRef.current;
    if (!iframe) return;

    setOutput([]);
    setIsRunning(true);

    // Assigning srcdoc reloads the sandboxed document, giving each run a
    // clean execution environment.
    iframe.srcdoc = `<!DOCTYPE html>
<html><head><meta charset="utf-8"></head>
<body>
<script>${RUNNER_SCRIPT}<\/script>
<script>
try {
${code}
} catch (e) {
  console.error(e instanceof Error ? e.name + ": " + e.message : String(e));
}
if (window.__jsPlaygroundDone) window.__jsPlaygroundDone();
<\/script>
</body></html>`;
  }, [code]);

  // Ctrl/Cmd + Enter runs the code.
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
        event.preventDefault();
        run();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [run]);

  return (
    <main className="flex h-dvh flex-col overflow-hidden">
      <EditorToolbar />

      <div ref={splitContainerRef} className="flex min-h-0 flex-1 flex-col">
        {/* Code editor area — resizable via the divider below. */}
        <div
          aria-label="Code editor"
          style={{ height: `${editorPercent}%` }}
          className="min-h-[80px] bg-[var(--card)]"
        >
          <CodeEditor value={code} onChange={setCode} onRun={run} />
        </div>

        {/* VS Code-style resize divider. */}
        <div
          role="separator"
          aria-orientation="horizontal"
          aria-label="Resize editor and output"
          title="Drag to resize"
          onPointerDown={startDragging}
          className="group relative h-1.5 shrink-0 cursor-row-resize touch-none border-y border-[var(--border)] bg-[var(--background)] transition-colors hover:bg-blue-500/40"
        >
          <span
            className={`absolute left-1/2 top-1/2 h-0.5 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full transition-colors ${
              isDragging
                ? "bg-blue-500"
                : "bg-[var(--muted-foreground)]/50 group-hover:bg-blue-500"
            }`}
          />
        </div>

        {/* Run button sits between the editor and output, on the left. */}
        <RunBar onRun={run} isRunning={isRunning} />

        {/* Output area — takes the remaining height. */}
        <div
          style={{ height: `${100 - editorPercent}%` }}
          className="flex min-h-[100px] flex-col"
        >
          <OutputPanel
            lines={output}
            isRunning={isRunning}
            onClear={() => setOutput([])}
          />
        </div>
      </div>

      {/* Hidden sandbox used only for executing user code. */}
      <iframe
        ref={iframeRef}
        title="JavaScript execution sandbox"
        sandbox="allow-scripts"
        className="hidden h-0 w-0 border-0"
      />
    </main>
  );
}


