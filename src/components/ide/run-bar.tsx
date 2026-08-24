"use client";

import { Play, Square } from "lucide-react";
import { Button } from "@/components/ui/button";

type RunBarProps = {
  onRun: () => void;
  isRunning: boolean;
};

export function RunBar({ onRun, isRunning }: RunBarProps) {
  return (
    <div className="flex shrink-0 items-center justify-between border-y border-[var(--border)] bg-[var(--card)] px-3 py-1.5">
      <Button
        size="sm"
        onClick={onRun}
        disabled={isRunning}
        aria-label="Run JavaScript code"
        title="Run (Ctrl/Cmd + Enter)"
      >
        {isRunning ? <Square /> : <Play />}
        {isRunning ? "Running…" : "Run"}
      </Button>
      <kbd className="hidden rounded border border-[var(--border)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)] sm:block">
        Ctrl + Enter
      </kbd>
    </div>
  );
}
