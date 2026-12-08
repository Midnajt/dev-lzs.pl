import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useHashView, type ViewName } from "@/lib/hash-view";
import {
  documentKinds,
  documentPageSize,
  filterDocuments,
  formatIsoDate,
  readDocumentQuery,
  writeDocumentQuery,
  type DocumentFile,
  type DocumentKind,
  type DocumentQuery,
} from "@/lib/documents";
import { useContent } from "@/lib/use-content";
import "@/styles/documents.css";

type DocumentCenterProps = {
  titleKey: string;
  leadKey: string;
  file: string;
  viewName: Extract<ViewName, "announcements" | "regulations">;
  pageId: string;
};

export function DocumentCenter({ titleKey, leadKey, file, viewName, pageId }: DocumentCenterProps) {
  const { t } = useTranslation();
  const { view, goTo } = useHashView();
  const content = useContent<DocumentFile>(file);
  const query = readDocumentQuery(view.search);
  const { q, year, kind } = query;
  const [draft, setDraft] = useState(q);
  const [syncedQuery, setSyncedQuery] = useState(q);
  if (q !== syncedQuery) {
    setSyncedQuery(q);
    setDraft(q);
  }

  useEffect(() => {
    const handle = window.setTimeout(() => {
      if (draft.trim() === q.trim()) return;
      const search = writeDocumentQuery({ q: draft, year, kind, page: 1 });
      if (search === (view.search ?? "")) return;
      goTo({ name: viewName, pageId, search });
    }, 300);
    return () => window.clearTimeout(handle);
  }, [draft, q, year, kind, view.search, viewName, pageId, goTo]);

  const readyDocuments = content.status === "ready" ? content.data.documents : null;
  const documents = useMemo(() => readyDocuments ?? [], [readyDocuments]);
  const years = useMemo(() => {
    const found = new Set<number>();
    for (const doc of documents) {
      if (doc.year) found.add(doc.year);
    }
    return [...found].sort((a, b) => b - a);
  }, [documents]);
  const kinds = documentKinds.filter((kind) => documents.some((doc) => doc.kind === kind));
  const filtered = filterDocuments(documents, query);
  const pageCount = Math.max(1, Math.ceil(filtered.length / documentPageSize()));
  const page = Math.min(query.page, pageCount);
  const visible = filtered.slice((page - 1) * documentPageSize(), page * documentPageSize());

  const commit = (partial: Partial<DocumentQuery>) => {
    const search = writeDocumentQuery({ ...query, ...partial, page: partial.page ?? 1 });
    if (search === (view.search ?? "")) return;
    goTo({ name: viewName, pageId, search });
  };

  return (
    <main id="main" tabIndex={-1} className="page">
      <div className="container">
        <h1>{t(titleKey)}</h1>
        <p className="lead">{t(leadKey)}</p>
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
              value={query.year}
              onChange={(event) => commit({ year: event.target.value })}
              disabled={content.status !== "ready"}
            >
              <option value="">{t("documents.allYears")}</option>
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </label>
          <label className="doc-field">
            <span>{t("documents.kindLabel")}</span>
            <select
              value={query.kind}
              onChange={(event) => commit({ kind: event.target.value })}
              disabled={content.status !== "ready"}
            >
              <option value="">{t("documents.allKinds")}</option>
              {kinds.map((kind) => (
                <option key={kind} value={kind}>
                  {t(`documents.kinds.${kind}`)}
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
              {t("documents.error")}
            </p>
            <button className="btn" type="button" onClick={content.retry}>
              {t("documents.retry")}
            </button>
          </div>
        ) : null}

        {content.status === "ready" ? (
          <>
            <p className="doc-count" aria-live="polite">
              {t("documents.count", { count: filtered.length })}
            </p>
            {filtered.length === 0 ? (
              <p>{documents.length === 0 ? t("documents.emptySource") : t("documents.empty")}</p>
            ) : (
              <ul className="doc-list">
                {visible.map((doc) => (
                  <li key={doc.id}>
                    <a className="doc-card" href={doc.url} target="_blank" rel="noopener noreferrer">
                      <span className="doc-card__title">{doc.title}</span>
                      <span className="doc-card__meta">
                        {[
                          doc.kind ? t(`documents.kinds.${doc.kind as DocumentKind}`) : "",
                          doc.place,
                          doc.publishedAt ? formatIsoDate(doc.publishedAt) : doc.year ? String(doc.year) : "",
                        ]
                          .filter(Boolean)
                          .join(" · ")}
                      </span>
                      <span className="visually-hidden">{t("documents.download")}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
            {filtered.length > documentPageSize() ? (
              <nav className="doc-pager" aria-label={t("documents.pagination")}>
                <button type="button" disabled={page <= 1} onClick={() => commit({ page: page - 1 })}>
                  {t("documents.prev")}
                </button>
                <span>{t("documents.page", { page, pages: pageCount })}</span>
                <button
                  type="button"
                  disabled={page >= pageCount}
                  onClick={() => commit({ page: page + 1 })}
                >
                  {t("documents.next")}
                </button>
              </nav>
            ) : null}
          </>
        ) : null}
      </div>
    </main>
  );
}
