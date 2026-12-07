import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

// New view: extend ViewName, add a case in parseHash and viewHref,
// a branch in App.tsx, meta keys in DocumentMeta and pl.json,
// and the hash in HASH_PAGES (vite.config.ts).
export type ViewName =
  | "home"
  | "news"
  | "announcements"
  | "regulations"
  | "calendar"
  | "galleries"
  | "contact"
  | "notFound";

export type HashView = {
  name: ViewName;
  /** In-page target, the segment after a known view. */
  anchor?: string;
};

export function parseHash(raw: string): HashView {
  const trimmed = raw.replace(/^#/, "").replace(/^\//, "").replace(/\/$/, "");
  if (!trimmed) return { name: "home" };

  const [head, ...rest] = trimmed.split("/");
  if (!head || rest.length > 0) return { name: "notFound" };

  switch (head) {
    case "aktualnosci":
      return { name: "news" };
    case "komunikaty":
      return { name: "announcements" };
    case "regulaminy":
      return { name: "regulations" };
    case "kalendarz":
      return { name: "calendar" };
    case "galerie":
      return { name: "galleries" };
    case "kontakt":
      return { name: "contact" };
    case "404":
      return { name: "notFound" };
    default:
      return { name: "notFound" };
  }
}

export function viewHref(view: HashView): string {
  switch (view.name) {
    case "home":
      return "#";
    case "news":
      return "#/aktualnosci";
    case "announcements":
      return "#/komunikaty";
    case "regulations":
      return "#/regulaminy";
    case "calendar":
      return "#/kalendarz";
    case "galleries":
      return "#/galerie";
    case "contact":
      return "#/kontakt";
    case "notFound":
      return "#/404";
  }
}

export function hashPath(view: HashView): string {
  const href = viewHref(view);
  return href === "#" ? "/" : `/${href}`;
}

export function normalizeHash(raw: string): string {
  return raw.replace(/^#/, "").replace(/^\//, "").replace(/\/$/, "");
}

type HashViewContextValue = {
  view: HashView;
  goTo: (next: HashView | string) => void;
  scrollTick: number;
};

const HashViewContext = createContext<HashViewContextValue | null>(null);

export function HashViewProvider({ children }: { children: ReactNode }) {
  const [view, setView] = useState<HashView>(() =>
    typeof window === "undefined" ? { name: "home" } : parseHash(window.location.hash),
  );
  const [scrollTick, setScrollTick] = useState(0);

  useEffect(() => {
    const onHash = () => setView(parseHash(window.location.hash));
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const goTo = useCallback((next: HashView | string) => {
    const href = typeof next === "string" ? (next.startsWith("#") ? next : `#${next}`) : viewHref(next);
    const current = normalizeHash(window.location.hash);
    const target = normalizeHash(href);

    if (href === "#" || href === "") {
      if (window.location.hash) {
        window.location.hash = "";
      } else {
        setView({ name: "home" });
        setScrollTick((n) => n + 1);
      }
      return;
    }

    if (current === target) {
      setScrollTick((n) => n + 1);
      return;
    }

    window.location.hash = href.replace(/^#/, "");
  }, []);

  const value = useMemo(() => ({ view, goTo, scrollTick }), [view, goTo, scrollTick]);

  return <HashViewContext.Provider value={value}>{children}</HashViewContext.Provider>;
}

export function useHashView() {
  const ctx = useContext(HashViewContext);
  if (!ctx) throw new Error("useHashView must be used within HashViewProvider");
  return ctx;
}
