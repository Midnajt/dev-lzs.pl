import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { HashLink } from "@/components/layout/HashLink";
import { findPage } from "@/config/pages";
import { site } from "@/config/site";
import type {
  ContactsBlock,
  DocumentsBlock,
  HtmlBlock,
  LinksBlock,
  Page,
  PageBlock,
  RegionBlock,
  StatsBlock,
} from "@/lib/content";
import { useHashView } from "@/lib/hash-view";
import { setPageMeta } from "@/lib/page-meta";
import { sanitizeArticleHtml } from "@/lib/sanitize-article";
import { useContent } from "@/lib/use-content";
import "@/styles/documents.css";
import "@/styles/content-page.css";
import "@/styles/news.css";

function cleanMetaDescription(raw: string | undefined, fallback: string) {
  if (!raw) return fallback;
  const cleaned = raw
    .replace(/\[[^\]]+\]/g, " ")
    .replace(/https?:\/\/\S+/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (cleaned.length < 48 || /^vc[_-]/i.test(cleaned)) return fallback;
  return cleaned.length > 160 ? `${cleaned.slice(0, 157).trimEnd()}…` : cleaned;
}

function pageContentPath(pageId: string) {
  return `content/pages/${pageId}.json`;
}

function HtmlBlockView({ block }: { block: HtmlBlock }) {
  const html = sanitizeArticleHtml(block.html);
  if (!html.trim()) return null;
  return <div className="article-body content-page__html" dangerouslySetInnerHTML={{ __html: html }} />;
}

function DocumentsBlockView({ block }: { block: DocumentsBlock }) {
  const { t } = useTranslation();
  if (!block.items.length) return null;
  return (
    <section className="content-page__section" aria-label={t("contentPage.documents")}>
      <h2>{t("contentPage.documents")}</h2>
      <ul className="content-page__docs">
        {block.items.map((item) => (
          <li key={`${item.url}-${item.title}`}>
            <a href={item.url} target="_blank" rel="noopener noreferrer">
              {item.title}
              <span className="visually-hidden"> {t("contentPage.newTab")}</span>
            </a>
            {item.year ? <span className="content-page__doc-year">{item.year}</span> : null}
          </li>
        ))}
      </ul>
    </section>
  );
}

function LinksBlockView({ block }: { block: LinksBlock }) {
  const { t } = useTranslation();
  if (!block.items.length) return null;
  return (
    <section className="content-page__section" aria-label={t("contentPage.links")}>
      <h2>{t("contentPage.links")}</h2>
      <ul className="content-page__links">
        {block.items.map((item) => (
          <li key={`${item.href}-${item.label}`}>
            {item.external || /^https?:\/\//i.test(item.href) ? (
              <a href={item.href} target="_blank" rel="noopener noreferrer">
                {item.label}
                <span className="visually-hidden"> {t("contentPage.newTab")}</span>
              </a>
            ) : (
              <HashLink to={item.href.startsWith("#") ? item.href : `#/${item.href.replace(/^\//, "")}`}>
                {item.label}
              </HashLink>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

function ContactsBlockView({ block }: { block: ContactsBlock }) {
  const { t } = useTranslation();
  if (!block.items.length) return null;
  return (
    <section className="content-page__section" aria-label={t("contentPage.contacts")}>
      <h2>{t("contentPage.contacts")}</h2>
      <ul className="content-page__contacts">
        {block.items.map((item) => (
          <li key={`${item.name}-${item.role ?? ""}`}>
            <p className="content-page__contact-name">{item.name}</p>
            {item.role ? <p className="content-page__contact-role">{item.role}</p> : null}
            {item.email ? (
              <p>
                <a href={`mailto:${item.email}`}>{item.email}</a>
              </p>
            ) : null}
            {item.phone ? (
              <p>
                <a href={`tel:${item.phone.replace(/\s+/g, "")}`}>{item.phone}</a>
              </p>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}

function StatsBlockView({ block }: { block: StatsBlock }) {
  const { t } = useTranslation();
  if (!block.items.length) return null;
  return (
    <section className="content-page__section" aria-label={t("contentPage.stats")}>
      <h2>{t("contentPage.stats")}</h2>
      <dl className="content-page__stats">
        {block.items.map((item) => (
          <div key={`${item.label}-${item.value}`}>
            <dt>{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function RegionBlockView({ block }: { block: RegionBlock }) {
  const { t } = useTranslation();
  return (
    <section className="content-page__section content-page__region" aria-label={t("contentPage.region")}>
      <h2>{block.name}</h2>
      <dl className="content-page__region-meta">
        {block.president ? (
          <div>
            <dt>{t("contentPage.president")}</dt>
            <dd>{block.president}</dd>
          </div>
        ) : null}
        {block.address ? (
          <div>
            <dt>{t("contentPage.address")}</dt>
            <dd>{block.address}</dd>
          </div>
        ) : null}
        {block.phone ? (
          <div>
            <dt>{t("contentPage.phone")}</dt>
            <dd>
              <a href={`tel:${block.phone.replace(/\s+/g, "")}`}>{block.phone}</a>
            </dd>
          </div>
        ) : null}
        {block.email ? (
          <div>
            <dt>{t("contentPage.email")}</dt>
            <dd>
              <a href={`mailto:${block.email}`}>{block.email}</a>
            </dd>
          </div>
        ) : null}
        {block.www ? (
          <div>
            <dt>{t("contentPage.www")}</dt>
            <dd>
              <a href={block.www} target="_blank" rel="noopener noreferrer">
                {block.www.replace(/^https?:\/\//i, "")}
                <span className="visually-hidden"> {t("contentPage.newTab")}</span>
              </a>
            </dd>
          </div>
        ) : null}
      </dl>
    </section>
  );
}

function BlockView({ block }: { block: PageBlock }) {
  switch (block.type) {
    case "html":
      return <HtmlBlockView block={block} />;
    case "documents":
      return <DocumentsBlockView block={block} />;
    case "links":
      return <LinksBlockView block={block} />;
    case "contacts":
      return <ContactsBlockView block={block} />;
    case "stats":
      return <StatsBlockView block={block} />;
    case "region":
      return <RegionBlockView block={block} />;
    default:
      return null;
  }
}

export function ContentPage() {
  const { t } = useTranslation();
  const { view } = useHashView();
  const entry = view.pageId ? findPage(view.pageId) : undefined;
  const titleKey = entry?.titleKey ?? "notFound.title";
  const path = view.pageId ? pageContentPath(view.pageId) : null;
  const content = useContent<Page>(path);

  const heading = t(titleKey);
  const readyPage = content.status === "ready" ? content.data : undefined;
  const pageTitle = readyPage?.title ? readyPage.title : heading;
  const missing =
    content.status === "error"
      ? content.error.status === 404
      : content.status === "ready" && (!readyPage || !readyPage.blocks?.length);
  const lead = readyPage?.lead;
  const indexable = entry?.indexable ?? true;

  useEffect(() => {
    if (!view.pageId) return;
    const fallbackDesc = t("meta.pageDesc", { title: pageTitle });
    setPageMeta({
      key: `page:${view.pageId}`,
      title: t("meta.pageTitle", { title: pageTitle, name: site.name }),
      description: cleanMetaDescription(lead, fallbackDesc),
      noindex: missing || !indexable,
    });
  }, [indexable, lead, missing, pageTitle, t, view.pageId]);

  useEffect(() => () => setPageMeta(null), []);

  return (
    <main id="main" tabIndex={-1} className="page content-page">
      <div className="container container--narrow">
        <header className="page-header">
          <h1>{pageTitle}</h1>
          {content.status === "ready" && content.data?.lead ? <p className="lead">{content.data.lead}</p> : null}
        </header>

        {content.status === "loading" ? <p aria-live="polite">{t("contentPage.loading")}</p> : null}

        {content.status === "error" ? (
          <div className="documents-empty" role="alert">
            <p>{content.error.status === 404 ? t("contentPage.missing") : t("contentPage.error")}</p>
            {content.error.status !== 404 ? (
              <button type="button" className="btn btn--ghost" onClick={content.retry}>
                {t("contentPage.retry")}
              </button>
            ) : null}
          </div>
        ) : null}

        {content.status === "ready" && content.data ? (
          content.data.blocks?.length ? (
            <div className="content-page__blocks">
              {content.data.blocks.map((block, index) => (
                <BlockView key={`${block.type}-${index}`} block={block} />
              ))}
            </div>
          ) : (
            <p className="documents-empty" role="status">
              {t("contentPage.missing")}
            </p>
          )
        ) : null}

        {content.status === "ready" && !content.data ? (
          <p className="documents-empty" role="status">
            {t("contentPage.missing")}
          </p>
        ) : null}
      </div>
    </main>
  );
}
