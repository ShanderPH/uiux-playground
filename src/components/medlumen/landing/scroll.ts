"use client";

import { useLenis } from "lenis/react";
import { useCallback } from "react";

/** Height kept clear for the fixed header when jumping to a section. */
export const HEADER_OFFSET = 72;

/**
 * Scrolls to a section through the page's Lenis instance when it exists
 * (desktop wheel, motion allowed), otherwise natively. Sections listed in
 * `flush` are aligned to the very top (the hero and the pinned track).
 */
export function useScrollToSection() {
  const lenis = useLenis();
  return useCallback(
    (target: string | number, options: { focus?: boolean } = {}) => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let top: number;
      let element: HTMLElement | null = null;
      if (typeof target === "number") {
        top = target;
      } else {
        element = document.getElementById(target);
        if (!element) return;
        const flush = target === "inicio" || target === "metodo";
        top = element.getBoundingClientRect().top + window.scrollY - (flush ? 0 : HEADER_OFFSET);
      }
      if (lenis && !reduce) lenis.scrollTo(top, { duration: 1 });
      else window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
      if (element && options.focus) element.focus({ preventScroll: true });
    },
    [lenis],
  );
}
