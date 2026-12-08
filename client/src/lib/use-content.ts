import { useEffect, useState } from "react";
import { ContentLoadError, loadContent } from "@/lib/content";

export type ContentState<T> =
  | { status: "loading"; data: null; error: null }
  | { status: "ready"; data: T; error: null }
  | { status: "error"; data: null; error: ContentLoadError };

export function useContent<T>(path: string) {
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState<ContentState<T>>({
    status: "loading",
    data: null,
    error: null,
  });

  useEffect(() => {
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
    setState({ status: "loading", data: null, error: null });
    setAttempt((value) => value + 1);
  };

  return { ...state, retry };
}
