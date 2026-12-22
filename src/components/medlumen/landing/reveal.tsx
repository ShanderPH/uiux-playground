"use client";

import { useInView } from "motion/react";
import { type ReactNode, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Entrance on first view (16 px rise + fade, 260 ms, CSS driven). Under
 * reduced motion the stylesheet shows everything immediately. Same markup on
 * server and client, so hydration never depends on the motion preference.
 */
export function Reveal({
  as: Tag = "div",
  className,
  children,
  delay = 0,
}: {
  as?: "div" | "article" | "li";
  className?: string;
  children: ReactNode;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const shown = useInView(ref, { once: true, amount: 0.15 });
  return (
    <Tag
      ref={ref as never}
      className={cn("ml-reveal", className)}
      data-shown={shown || undefined}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
