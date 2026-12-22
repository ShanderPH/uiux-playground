"use client";

import { ThemeToggle } from "@/components/motion/theme-toggle";

export function SiteHeader() {
  return (
    <header className="glass-thin sticky top-0 z-40 border-x-0 border-t-0">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 md:px-6">
        <a href="#top" className="flex items-center gap-2 font-semibold">
          <span className="grid size-7 place-items-center rounded-lg bg-primary text-primary-foreground font-mono text-xs">
            UX
          </span>
          <span className="font-[family-name:var(--font-display)] text-lg tracking-tight">Playground</span>
          <span className="hidden rounded-full border border-border px-2 py-0.5 font-mono text-[10px] text-muted-foreground sm:inline">
            Next 16.5 · React 19.3 · beUI
          </span>
        </a>
        <div className="flex items-center gap-2">
          <kbd className="hidden rounded-md border border-border bg-muted px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground md:inline">
            ⌘K
          </kbd>
          <ThemeToggle
            variant="circle-blur"
            start="top-right"
            className="press size-9 rounded-lg border border-border hover:bg-muted"
            iconClassName="size-4"
          />
        </div>
      </div>
    </header>
  );
}
