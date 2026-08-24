"use client";

import { ThemeToggle } from "@/components/ide/theme-toggle";

export function EditorToolbar() {
  return (
    <header className="flex h-12 shrink-0 items-center justify-between border-b border-[var(--border)] px-4">
      <div className="flex items-center gap-2">
        <span className="text-sm font-semibold tracking-tight">
          JSLab
          <span className="ml-2 hidden text-xs font-normal text-[var(--muted-foreground)] sm:inline">
            JavaScript Playground
          </span>
        </span>
      </div>

      <div className="flex items-center gap-2">
        <ThemeToggle />
      </div>
    </header>
  );
}

