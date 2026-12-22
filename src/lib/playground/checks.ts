"use client";

import { useSyncExternalStore } from "react";

export type CheckStatus = "untested" | "pass" | "fail";
type CheckMap = Record<string, CheckStatus>;

const KEY = "playground:checks:v1";
const EMPTY: CheckMap = {};
const listeners = new Set<() => void>();
let cache: CheckMap | null = null;

function read(): CheckMap {
  if (cache) return cache;
  try {
    cache = JSON.parse(localStorage.getItem(KEY) ?? "{}") as CheckMap;
  } catch {
    cache = {};
  }
  return cache;
}

function write(next: CheckMap) {
  cache = next;
  localStorage.setItem(KEY, JSON.stringify(next));
  for (const l of listeners) l();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useChecks(): CheckMap {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export function setCheck(id: string, status: CheckStatus) {
  const next = { ...read() };
  if (status === "untested") delete next[id];
  else next[id] = status;
  write(next);
}

export function resetChecks() {
  write({});
}
