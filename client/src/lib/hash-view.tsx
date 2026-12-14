import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { findPage, type CoreView } from "@/config/pages";

export type ViewName = CoreView | "page" | "article" | "notFound";

export type HashView = {
  name: ViewName;
  /** Manifest id, for example `o-nas/statut` or `aktualnosci`. */
  pageId?: string;
  /** Child segment: article slug or gallery year. */
  slug?: string;
  /** In-page target, when a view scrolls to an element id. */
  anchor?: string;
  /** Raw query without `?`, for example `q=spala`. */
  search?: string;
};

function childSlug(id: string) {
  const slash = id.indexOf("/");
  return slash === -1 ? undefined : id.slice(slash + 1);
}

export function splitHash(raw: string): { path: string; search: string } {
  const withoutHash = raw.replace(/^#/, "");
  const queryAt = withoutHash.indexOf("?");
  const pathPart = queryAt === -1 ? withoutHash : withoutHash.slice(0, queryAt);
  const search = queryAt === -1 ? "" : withoutHash.slice(queryAt + 1);
  const path = pathPart.replace(/^\//, "").replace(/\/$/, "");
  return { path, search };
}

export function parseHash(raw: string): HashView {
  const { path, search } = splitHash(raw);
  const searchField = search ? { search } : {};
  if (!path) return { name: "home", pageId: "", ...searchField };
  if (path === "404") return { name: "notFound" };

  const entry = findPage(path);
  if (entry?.core) {
    return { name: entry.core, pageId: entry.id, slug: childSlug(entry.id), ...searchField };
  }
  if (entry) return { name: "page", pageId: entry.id, ...searchField };

  const [head, ...rest] = path.split("/");
  if (head === "aktualnosci" && rest.length === 1 && rest[0]) {
    return { name: "article", pageId: "aktualnosci", slug: rest[0], ...searchField };
  }
  return { name: "notFound" };
}

function withSearch(href: string, search?: string) {
  if (!search) return href;
  return `${href}?${search}`;
}

export function viewHref(view: HashView): string {
  let href = "#";
  switch (view.name) {
    case "home":
      href = "#";
      break;
    case "news":
      href = "#/aktualnosci";
      break;
    case "article":
      href = `#/aktualnosci/${view.slug ?? ""}`;
      break;
    case "announcements":
      href = "#/komunikaty";
      break;
    case "regulations":
      href = "#/regulaminy";
      break;
    case "calendar":
      href = "#/kalendarz";
      break;
    case "galleries":
      href = view.slug ? `#/galerie/${view.slug}` : "#/galerie";
      break;
    case "contact":
      href = "#/kontakt";
      break;
    case "ui":
      href = "#/ui";
      break;
    case "page":
      href = view.pageId ? `#/${view.pageId}` : "#/404";
      break;
    case "notFound":
      href = "#/404";
      break;
  }
  return withSearch(href, view.search);
}

export function hashPath(view: HashView): string {
  const href = viewHref(view);
  return href === "#" ? "/" : `/${href}`;
}

export function normalizeHash(raw: string): string {
  const { path, search } = splitHash(raw);
  return search ? `${path}?${search}` : path;
}

type HashViewContextValue = {
  view: HashView;
  goTo: (next: HashView | string) => void;
  scrollTick: number;
};

const HashViewContext = createContext<HashViewContextValue | null>(null);

export function HashViewProvider({ children }: { children: ReactNode }) {
  const [view, setView] = useState<HashView>(() =>
    typeof window === "undefined" ? { name: "home", pageId: "" } : parseHash(window.location.hash),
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
        setView({ name: "home", pageId: "" });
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
