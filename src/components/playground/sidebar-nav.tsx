"use client";

import { RotateCcw } from "lucide-react";
import { resetChecks, useChecks } from "@/lib/playground/checks";
import { ALL_DEMOS, SECTIONS } from "@/lib/playground/registry";
import { cn } from "@/lib/utils";

export function SidebarNav() {
  const checks = useChecks();
  const total = ALL_DEMOS.length;
  const passed = ALL_DEMOS.filter((d) => checks[d.id] === "pass").length;
  const failed = ALL_DEMOS.filter((d) => checks[d.id] === "fail").length;
  const pct = Math.round((passed / total) * 100);

  return (
    <nav aria-label="Seções" className="space-y-6">
      <div className="space-y-2 rounded-xl border border-border bg-card p-4">
        <div className="flex items-baseline justify-between">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Progresso</p>
          <p className="font-mono text-sm tabular-nums">
            {passed}/{total}
          </p>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-primary transition-[width] duration-500" style={{ width: `${pct}%` }} />
        </div>
        <div className="flex items-center justify-between text-[11px] text-muted-foreground">
          <span>
            {failed > 0 ? <span className="text-destructive">{failed} com problema</span> : `${pct}% aprovado`}
          </span>
          <button
            type="button"
            onClick={resetChecks}
            className="inline-flex items-center gap-1 hover:text-foreground"
          >
            <RotateCcw className="size-3" /> Resetar
          </button>
        </div>
      </div>
      <ul className="space-y-0.5">
        {SECTIONS.map((s, i) => {
          const done = s.demos.filter((d) => checks[d.id] === "pass").length;
          const bad = s.demos.some((d) => checks[d.id] === "fail");
          return (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className="group flex items-center justify-between rounded-md px-2 py-1.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <span className="flex items-center gap-2">
                  <span className="font-mono text-[10px] text-muted-foreground/70">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </span>
                <span
                  className={cn(
                    "font-mono text-[11px] tabular-nums",
                    done === s.demos.length && "text-success",
                    bad && "text-destructive",
                  )}
                >
                  {done}/{s.demos.length}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
