"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { OutputLine } from "@/lib/output";

type OutputPanelProps = {
  lines: OutputLine[];
  isRunning: boolean;
  onClear: () => void;
};

function formatValue(value: unknown): string {
  if (typeof value === "string") return value;
  try {
    return JSON.stringify(value, null, 2) ?? String(value);
  } catch {
    return String(value);
  }
}

export function OutputPanel({ lines, isRunning, onClear }: OutputPanelProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  return (
    <section
      aria-label="Output"
      className="flex min-h-[140px] flex-col border-t border-[var(--border)]"
    >
      <header className="flex items-center justify-between px-4 py-1.5">
        <h2 className="text-xs font-medium uppercase tracking-wider text-[var(--muted-foreground)]">
          Output
          {isRunning ? (
            <span className="ml-2 normal-case tracking-normal">
              Running…
            </span>
          ) : null}
        </h2>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClear}
          disabled={isRunning || lines.length === 0}
          className="text-[var(--muted-foreground)]"
        >
          <X />
          Clear
        </Button>
      </header>
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto bg-[var(--card)] px-4 py-3 font-mono text-sm leading-relaxed"
      >
        {lines.length === 0 && !isRunning ? (
          <p className="text-[var(--muted-foreground)]">
            Run your code to see output here.
          </p>
        ) : (
          lines.map((line, i) =>
            line.kind === "error" ? (
              <pre
                key={i}
                className="whitespace-pre-wrap text-[var(--error)]"
              >
                {line.message}
              </pre>
            ) : (
              <pre key={i} className="whitespace-pre-wrap">
                <span className="mr-2 select-none text-[var(--muted-foreground)]">
                  ›
                </span>
                {line.message}
              </pre>
            ),
          )
        )}
      </div>
    </section>
  );
}

export { formatValue };
