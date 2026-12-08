import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { NewsCard } from "@/components/news/NewsCard";
import { site } from "@/config/site";
import { useHashView } from "@/lib/hash-view";
import {
  NEWS_INDEX,
  filterNews,
  newsPageSize,
  readNewsQuery,
  writeNewsQuery,
  type NewsIndexFile,
  type NewsQuery,
} from "@/lib/news";
import { useContent } from "@/lib/use-content";
import "@/styles/documents.css";
import "@/styles/news.css";

const MONTHS = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"];

function monthName(month: string) {
  return new Intl.DateTimeFormat("pl-PL", { month: "long" }).format(new Date(2024, Number(month) - 1, 1));
}

export function NewsPage() {
  const { t } = useTranslation();
  const { view, goTo } = useHashView();
  const content = useContent<NewsIndexFile>(NEWS_INDEX);
  const query = readNewsQuery(view.search);
  const { q, year, month } = query;
  const [draft, setDraft] = useState(q);
  const [syncedQuery, setSyncedQuery] = useState(q);
  if (q !== syncedQuery) {
    setSyncedQuery(q);
    setDraft(q);
  }

  useEffect(() => {
    const handle = window.setTimeout(() => {
      if (draft.trim() === q.trim()) return;
      const search = writeNewsQuery({ q: draft, year, month, page: 1 });
      if (search === (view.search ?? "")) return;
      goTo({ name: "news", pageId: "aktualnosci", search });
    }, 300);
    return () => window.clearTimeout(handle);
  }, [draft, q, year, month, view.search, goTo]);

  const readyItems = content.status === "ready" ? content.data.articles : null;
  const items = useMemo(() => readyItems ?? [], [readyItems]);
  const years = useMemo(() => [...new Set(items.map((item) => item.date.slice(0, 4)))].sort().reverse(), [items]);
  const months = year ? MONTHS.filter((m) => items.some((item) => item.date.startsWith(`${year}-${m}`))) : [];
  const filtered = filterNews(items, query);
  const pageCount = Math.max(1, Math.ceil(filtered.length / newsPageSize()));
  const page = Math.min(query.page, pageCount);
  const visible = filtered.slice((page - 1) * newsPageSize(), page * newsPageSize());

  const commit = (partial: Partial<NewsQuery>) => {
    const search = writeNewsQuery({ ...query, ...partial, page: partial.page ?? 1 });
    if (search === (view.search ?? "")) return;
    goTo({ name: "news", pageId: "aktualnosci", search });
  };

  const changePage = (next: number) => {
    commit({ page: next });
    document.getElementById("news-results")?.scrollIntoView({ block: "start" });
  };

  return (
    <main id="main" tabIndex={-1} className="page">
      <div className="container">
        <h1>{t("news.title")}</h1>
        <p className="lead">{t("news.lead")}</p>
        <form className="doc-toolbar" role="search" onSubmit={(event) => event.preventDefault()}>
          <label className="doc-field">
            <span>{t("documents.searchLabel")}</span>
            <input
              type="search"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              autoComplete="off"
            />
          </label>
          <label className="doc-field">
            <span>{t("documents.yearLabel")}</span>
            <select
              value={year}
              onChange={(event) => commit({ year: event.target.value, month: "" })}
              disabled={content.status !== "ready"}
            >
              <option value="">{t("documents.allYears")}</option>
              {years.map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </label>
          <label className="doc-field">
            <span>{t("news.monthLabel")}</span>
            <select
              value={month}
              onChange={(event) => commit({ month: event.target.value })}
              disabled={content.status !== "ready" || !year}
            >
              <option value="">{t("news.allMonths")}</option>
              {months.map((value) => (
                <option key={value} value={value}>
                  {monthName(value)}
                </option>
              ))}
            </select>
          </label>
        </form>

        {content.status === "loading" ? (
          <p className="doc-count" aria-live="polite">
            {t("documents.loading")}
          </p>
        ) : null}

        {content.status === "error" ? (
          <div>
            <p className="doc-count" role="alert">
              {t("news.error")}
            </p>
            <button className="btn" type="button" onClick={content.retry}>
              {t("documents.retry")}
            </button>
          </div>
        ) : null}

        {content.status === "ready" ? (
          <>
            <p className="doc-count" id="news-results" aria-live="polite">
              {t("news.count", { count: filtered.length })}
            </p>
            {filtered.length === 0 ? (
              <p>{items.length === 0 ? t("news.emptySource") : t("news.empty")}</p>
            ) : (
              <ul className="news-grid">
                {visible.map((item) => (
                  <li key={item.id}>
                    <NewsCard item={item} />
                  </li>
                ))}
              </ul>
            )}
            {filtered.length > newsPageSize() ? (
              <nav className="doc-pager" aria-label={t("documents.pagination")}>
                <button type="button" disabled={page <= 1} onClick={() => changePage(page - 1)}>
                  {t("documents.prev")}
                </button>
                <span>{t("documents.page", { page, pages: pageCount })}</span>
                <button type="button" disabled={page >= pageCount} onClick={() => changePage(page + 1)}>
                  {t("documents.next")}
                </button>
              </nav>
            ) : null}
            <p className="news-archive">
              {t("news.archiveNote", { since: content.data.since.slice(0, 4) })}{" "}
              <a href={site.newsArchive} target="_blank" rel="noopener noreferrer">
                {t("news.archiveLink")}
                <span className="visually-hidden"> {t("calendar.newTab")}</span>
              </a>
            </p>
          </>
        ) : null}
      </div>
    </main>
  );
}
