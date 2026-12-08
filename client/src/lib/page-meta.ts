import { useSyncExternalStore } from "react";

/** Title and description a view learns only after loading its content. */
export type PageMeta = {
  key: string;
  title: string;
  description: string;
  image?: string;
  noindex?: boolean;
};

let current: PageMeta | null = null;
const listeners = new Set<() => void>();

export function setPageMeta(next: PageMeta | null) {
  if (current === next) return;
  current = next;
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function usePageMeta() {
  return useSyncExternalStore(
    subscribe,
    () => current,
    () => null,
  );
}
