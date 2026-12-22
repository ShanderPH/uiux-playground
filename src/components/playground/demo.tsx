"use client";

import { Check, Terminal, X } from "lucide-react";
import type { ReactNode } from "react";
import { type CheckStatus, setCheck, useChecks } from "@/lib/playground/checks";
import { ALL_DEMOS, SECTIONS } from "@/lib/playground/registry";
import { cn } from "@/lib/utils";

/** Wraps one registry section. Children are <Demo> cards. */
export function PlaygroundSection({
  id,
  children,
  className,
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  const section = SECTIONS.find((s) => s.id === id);
  if (!section) throw new Error(`Unknown playground section "${id}" - add it to lib/playground/registry.ts`);
  const index = SECTIONS.indexOf(section) + 1;

  return (
    <section id={id} className="scroll-mt-24 space-y-6">
      <header className="space-y-2">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
          {String(index).padStart(2, "0")} / {section.title}
        </p>
        <h2 className="text-3xl font-semibold md:text-4xl">{section.title}</h2>
        <p className="max-w-2xl text-muted-foreground">{section.description}</p>
      </header>
      <div className={cn("grid gap-6 lg:grid-cols-2", className)}>{children}</div>
    </section>
  );
}

const STATUS_STYLE: Record<CheckStatus, string> = {
  untested: "border-border text-muted-foreground",
  pass: "border-success/40 bg-success/10 text-success",
  fail: "border-destructive/40 bg-destructive/10 text-destructive",
};
const STATUS_LABEL: Record<CheckStatus, string> = {
  untested: "Não testado",
  pass: "Aprovado",
  fail: "Com problema",
};

export function CheckControl({ id }: { id: string }) {
  const status = useChecks()[id] ?? "untested";
  return (
    <div className="flex items-center gap-1.5">
      <span
        className={cn(
          "rounded-full border px-2 py-0.5 text-[11px] font-medium transition-colors",
          STATUS_STYLE[status],
        )}
      >
        {STATUS_LABEL[status]}
      </span>
      <button
        type="button"
        aria-label="Marcar como aprovado"
        aria-pressed={status === "pass"}
        onClick={() => setCheck(id, status === "pass" ? "untested" : "pass")}
        className={cn(
          "press grid size-7 place-items-center rounded-md border border-border hover:bg-success/10 hover:text-success",
          status === "pass" && "border-success/50 bg-success/15 text-success",
        )}
      >
        <Check className="size-3.5" />
      </button>
      <button
        type="button"
        aria-label="Marcar com problema"
        aria-pressed={status === "fail"}
        onClick={() => setCheck(id, status === "fail" ? "untested" : "fail")}
        className={cn(
          "press grid size-7 place-items-center rounded-md border border-border hover:bg-destructive/10 hover:text-destructive",
          status === "fail" && "border-destructive/50 bg-destructive/15 text-destructive",
        )}
      >
        <X className="size-3.5" />
      </button>
    </div>
  );
}

/**
 * One component under test.
 * - `id` must exist in lib/playground/registry.ts
 * - `useCases` renders a checklist of scenarios the tester should try
 * - `span` makes the card full-width in the 2-col grid
 */
export function Demo({
  id,
  children,
  useCases,
  span,
  previewClassName,
  plain,
}: {
  id: string;
  children: ReactNode;
  useCases?: string[];
  span?: boolean;
  previewClassName?: string;
  /** Skip the grid backdrop on the preview area. */
  plain?: boolean;
}) {
  const demo = ALL_DEMOS.find((d) => d.id === id);
  if (!demo) throw new Error(`Unknown demo "${id}" - add it to lib/playground/registry.ts`);

  return (
    <article
      id={`demo-${id}`}
      className={cn(
        "flex min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-[0_1px_0_0_var(--border-strong)]",
        span && "lg:col-span-2",
      )}
    >
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold">{demo.name}</h3>
          {demo.slug && (
            <p className="flex items-center gap-1 truncate font-mono text-[11px] text-muted-foreground">
              <Terminal className="size-3 shrink-0" />
              npx shadcn add @beui/{demo.slug}
            </p>
          )}
        </div>
        <CheckControl id={id} />
      </header>
      <div
        className={cn(
          "relative flex min-h-56 flex-1 items-center justify-center p-6",
          !plain && "bg-grid [background-position:center] [mask-composite:intersect]",
          previewClassName,
        )}
      >
        {children}
      </div>
      {useCases && useCases.length > 0 && (
        <footer className="border-t border-border bg-muted/40 px-4 py-3">
          <p className="mb-1.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            Casos de uso para testar
          </p>
          <ul className="grid gap-1 text-xs text-muted-foreground sm:grid-cols-2">
            {useCases.map((u) => (
              <li key={u} className="flex gap-1.5">
                <span className="mt-1.5 size-1 shrink-0 rounded-full bg-primary" />
                {u}
              </li>
            ))}
          </ul>
        </footer>
      )}
    </article>
  );
}
