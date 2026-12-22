"use client";

import { useSyncExternalStore } from "react";

/**
 * SSR-safe media query. The server snapshot (and the hydration pass) always
 * reports `fallback`, so markup never mismatches; the real value arrives in
 * the commit right after hydration.
 */
export function useMediaQuery(query: string, fallback = false) {
  return useSyncExternalStore(
    (onChange) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => fallback,
  );
}

/** `true` when the system asks for reduced motion. `false` during SSR/hydration. */
export function usePrefersReducedMotion() {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}

/** `true` once the component has hydrated on the client. */
export function useHydrated() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}
