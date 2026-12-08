import { useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { HashLink } from "@/components/layout/HashLink";
import { site } from "@/config/site";
import { formatIsoDate } from "@/lib/documents";
import { useHashView, viewHref } from "@/lib/hash-view";
import { NEWS_INDEX, newsMonthFile, type NewsIndexFile, type NewsItem, type NewsMonthFile } from "@/lib/news";
import { setPageMeta } from "@/lib/page-meta";
import { sanitizeArticleHtml } from "@/lib/sanitize-article";
import { useContent } from "@/lib/use-content";
import "@/styles/news.css";

const newsHref = viewHref({ name: "news", pageId: "aktualnosci" });

function articleHref(item: NewsItem) {
  return viewHref({ name: "article", pageId: "aktualnosci", slug: item.slug });
}

function BackLink() {
  const { t } = useTranslation();
  return (
    <p className="article__back">
      <HashLink to={newsHref}>{t("news.back")}</HashLink>
    </p>
  );
}

function ArticleBody({ item, newer, older }: { item: NewsItem; newer?: NewsItem; older?: NewsItem }) {
  const { t } = useTranslation();
  const content = useContent<NewsMonthFile>(newsMonthFile(item.date));
  const article = content.status === "ready" ? content.data.articles.find((entry) => entry.slug === item.slug) : undefined;
  const html = useMemo(() => (article ? sanitizeArticleHtml(article.body) : ""), [article]);
  const image = article?.image ?? item.thumb;

  return (
    <article className="article">
      <BackLink />
      <h1 className="article__title">{item.title}</h1>
      <p className="article__meta">
        <time dateTime={item.date}>{formatIsoDate(item.date)}</time>
        {item.categories?.length ? <span> · {item.categories.join(", ")}</span> : null}
      </p>
      {image ? (
        <img className="article__image" src={image} alt={item.imageAlt ?? ""} decoding="async" />
      ) : null}

      {content.status === "loading" ? <p aria-live="polite">{t("documents.loading")}</p> : null}
      {content.status === "error" ? (
        <div>
          <p role="alert">{t("news.articleError")}</p>
          <button className="btn" type="button" onClick={content.retry}>
            {t("documents.retry")}
          </button>
        </div>
      ) : null}
      {content.status === "ready" ? (
        article ? (
          <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
        ) : (
          <p>{t("news.articleError")}</p>
        )
      ) : null}

      {newer || older ? (
        <nav className="article__pager" aria-label={t("news.pagerLabel")}>
          {older ? (
            <HashLink className="article__pager-link" to={articleHref(older)}>
              <span className="article__pager-hint">{t("news.older")}</span>
              {older.title}
            </HashLink>
          ) : (
            <span />
          )}
          {newer ? (
            <HashLink className="article__pager-link article__pager-link--next" to={articleHref(newer)}>
              <span className="article__pager-hint">{t("news.newer")}</span>
              {newer.title}
            </HashLink>
          ) : null}
        </nav>
      ) : null}
    </article>
  );
}

function MissingArticle({ since }: { since: string }) {
  const { t } = useTranslation();
  return (
    <article className="article">
      <BackLink />
      <h1 className="article__title">{t("news.missingTitle")}</h1>
      <p className="lead">{t("news.missingLead", { since })}</p>
      <p className="page__actions article__actions">
        <HashLink className="btn" to={newsHref}>
          {t("news.missingList")}
        </HashLink>
        <a className="btn btn--ghost" href={site.newsArchive} target="_blank" rel="noopener noreferrer">
          {t("news.archiveLink")}
          <span className="visually-hidden"> {t("calendar.newTab")}</span>
        </a>
      </p>
    </article>
  );
}

export function ArticlePage() {
  const { t } = useTranslation();
  const { view } = useHashView();
  const slug = view.slug ?? "";
  const index = useContent<NewsIndexFile>(NEWS_INDEX);
  const items = index.status === "ready" ? index.data.articles : null;
  const position = items ? items.findIndex((item) => item.slug === slug) : -1;
  const item = items && position >= 0 ? items[position] : undefined;
  const missing = index.status === "ready" && !item;

  useEffect(() => {
    if (item) {
      setPageMeta({
        key: `article:${item.slug}`,
        title: t("meta.articleNamed", { title: item.title, name: site.name }),
        description: item.excerpt ?? t("meta.articleDesc"),
        image: item.thumb,
      });
    } else if (missing) {
      setPageMeta({
        key: `article:${slug}`,
        title: t("meta.articleTitle", { name: site.name }),
        description: t("meta.articleDesc"),
        noindex: true,
      });
    }
  }, [item, missing, slug, t]);

  useEffect(() => () => setPageMeta(null), []);

  return (
    <main id="main" tabIndex={-1} className="page">
      <div className="container">
        {index.status === "loading" ? (
          <>
            <h1>{t("news.articleTitle")}</h1>
            <p aria-live="polite">{t("documents.loading")}</p>
          </>
        ) : null}
        {index.status === "error" ? (
          <>
            <h1>{t("news.articleTitle")}</h1>
            <p role="alert">{t("news.error")}</p>
            <button className="btn" type="button" onClick={index.retry}>
              {t("documents.retry")}
            </button>
          </>
        ) : null}
        {item && items ? (
          <ArticleBody key={item.slug} item={item} newer={items[position - 1]} older={items[position + 1]} />
        ) : null}
        {missing ? <MissingArticle since={index.data.since.slice(0, 4)} /> : null}
      </div>
    </main>
  );
}
