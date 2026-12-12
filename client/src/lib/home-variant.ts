import { useSyncExternalStore } from "react";

export const homeVariants = ["a", "b", "c", "d"] as const;
export type HomeVariant = (typeof homeVariants)[number];

const ready = new Set<HomeVariant>(["a", "b", "c", "d"]);

export function isHomeVariantReady(variant: HomeVariant) {
  return ready.has(variant);
}

const STORAGE_KEY = "lzs-home-variant";
const DEFAULT_VARIANT: HomeVariant = "b";

function parse(value: string | null): HomeVariant {
  if (value === "a" || value === "b" || value === "c" || value === "d") return value;
  return DEFAULT_VARIANT;
}

function readStored(): HomeVariant {
  try {
    const value = parse(localStorage.getItem(STORAGE_KEY));
    return isHomeVariantReady(value) ? value : DEFAULT_VARIANT;
  } catch {
    return DEFAULT_VARIANT;
  }
}

let current: HomeVariant = typeof window === "undefined" ? DEFAULT_VARIANT : readStored();
const listeners = new Set<() => void>();

export function getHomeVariant() {
  return current;
}

export function setHomeVariant(next: HomeVariant) {
  if (!isHomeVariantReady(next) || next === current) return;
  current = next;
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    /* private mode or a full quota */
  }
  listeners.forEach((listener) => listener());
}

export function subscribeHomeVariant(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useHomeVariant() {
  return useSyncExternalStore(subscribeHomeVariant, getHomeVariant, () => DEFAULT_VARIANT);
}
