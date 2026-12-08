import { useEffect, useState } from "react";
import { ContentLoadError, loadContent } from "@/lib/content";

type ActiveContentState<T> =
  | { status: "loading"; data: null; error: null }
  | { status: "ready"; data: T; error: null }
  | { status: "error"; data: null; error: ContentLoadError };

export type ContentState<T> = ActiveContentState<T> | { status: "idle"; data: null; error: null };

type ActiveResult<T> = ActiveContentState<T> & { retry: () => void };
type IdleResult = { status: "idle"; data: null; error: null; retry: () => void };

export function useContent<T>(path: string): ActiveResult<T>;
export function useContent<T>(path: string | null): ActiveResult<T> | IdleResult;
export function useContent<T>(path: string | null): ActiveResult<T> | IdleResult {
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState<ActiveContentState<T>>({
    status: "loading",
    data: null,
    error: null,
  });

  useEffect(() => {
    if (!path) return;

    const controller = new AbortController();
    let active = true;
    loadContent<T>(path, controller.signal)
      .then((data) => {
        if (active) setState({ status: "ready", data, error: null });
      })
      .catch((error: unknown) => {
        if (!active) return;
        const parsed = error instanceof ContentLoadError ? error : new ContentLoadError(path, null);
        setState({ status: "error", data: null, error: parsed });
      });
    return () => {
      active = false;
      controller.abort();
    };
  }, [path, attempt]);

  const retry = () => {
    if (!path) return;
    setState({ status: "loading", data: null, error: null });
    setAttempt((value) => value + 1);
  };

  if (!path) {
    return { status: "idle", data: null, error: null, retry };
  }

  if (state.status === "ready") {
    return { status: "ready", data: state.data, error: null, retry };
  }
  if (state.status === "error") {
    return { status: "error", data: null, error: state.error, retry };
  }
  return { status: "loading", data: null, error: null, retry };
}
