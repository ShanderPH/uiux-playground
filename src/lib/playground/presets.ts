"use client";

import { useCallback, useSyncExternalStore } from "react";

export const PALETTES = [
  { id: "ember", label: "Ember", swatch: "oklch(64% 0.19 38)" },
  { id: "lagoon", label: "Lagoon", swatch: "oklch(64% 0.15 200)" },
  { id: "orchid", label: "Orchid", swatch: "oklch(64% 0.2 305)" },
  { id: "citrus", label: "Citrus", swatch: "oklch(64% 0.19 128)" },
] as const;
export type PaletteId = (typeof PALETTES)[number]["id"];

export const RADII = [
  { id: "sharp", label: "Sharp" },
  { id: "default", label: "Default" },
  { id: "round", label: "Round" },
] as const;
export type RadiusId = (typeof RADII)[number]["id"];

const listeners = new Set<() => void>();
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
const emit = () => {
  for (const l of listeners) l();
};

function usePreset<T extends string>(storageKey: string, attr: "palette" | "radius", fallback: T) {
  const value = useSyncExternalStore(
    subscribe,
    () => (document.documentElement.dataset[attr] as T | undefined) ?? fallback,
    () => fallback,
  );
  const set = useCallback(
    (next: T) => {
      const root = document.documentElement;
      if (next === fallback) delete root.dataset[attr];
      else root.dataset[attr] = next;
      localStorage.setItem(storageKey, next);
      emit();
    },
    [attr, fallback, storageKey],
  );
  return [value, set] as const;
}

export const usePalette = () => usePreset<PaletteId>("playground:palette", "palette", "ember");
export const useRadius = () => usePreset<RadiusId>("playground:radius", "radius", "default");
