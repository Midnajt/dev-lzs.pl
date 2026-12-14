import { Fragment } from "react";
import { useTranslation } from "react-i18next";
import { HashLink } from "@/components/layout/HashLink";
import { PartnerStrip } from "@/components/layout/PartnerStrip";
import { assets, heroSlides } from "@/config/assets";
import { links } from "@/config/links";
import { pageHashById, pagesInGroup } from "@/config/pages";
import { site, yearsActive } from "@/config/site";
import { formatEventRange, fromIso, upcomingEvents } from "@/lib/calendar";
import type { Event } from "@/lib/content";
import { documentKinds, formatIsoDate, type DocumentFile, type DocumentRecord } from "@/lib/documents";
import { viewHref } from "@/lib/hash-view";
import { NEWS_INDEX, type NewsIndexFile } from "@/lib/news";
import { useContent, type ContentState } from "@/lib/use-content";
import "@/styles/home-c.css";

const FACTS = [
  { id: "clubs", vars: { count: site.clubsApproxThousands } },
  { id: "years", vars: { count: yearsActive() } },
  { id: "members", vars: { count: site.membersApproxThousands } },
  { id: "olympians", vars: { count: site.olympiansMin } },
  { id: "medals", vars: {} },
] as const;

const KINDS = new Set<string>(documentKinds);

function tagOf(kind: string | undefined, fallback: string, label: (key: string) => string) {
  if (kind && KINDS.has(kind)) return label(`documents.kinds.${kind}`);
  return fallback;
}

function diaryWhen(event: Event) {
  const start = fromIso(event.startDate);
  const day = new Intl.DateTimeFormat("pl-PL", { day: "2-digit" }).format(start);
  const month = new Intl.DateTimeFormat("pl-PL", { month: "short" }).format(start).replace(".", "");
  return { day, month };
}

function Spread({ news }: { news: ContentState<NewsIndexFile> }) {
  const { t } = useTranslation();
  const slide = heroSlides[0];
  const articles = news.status === "ready" ? news.data.articles.slice(0, 6) : [];

  return (
    <header className="hc-spread">
      <div className="hc-mast">
        <div className="hc-mast__media">
          <img
            src={slide.src}
            alt={t(`home.hero.slides.${slide.id}`)}
            width={slide.width}
            height={slide.height}
            style={{ objectPosition: slide.focus }}
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <div className="hc-mast__copy">
          <p className="hc-kicker">{t("home.kicker", { year: site.foundedYear })}</p>
          <h1>{t("home.title", { name: site.name })}</h1>
          <p className="hc-lead">
            {t("home.lead", {
              year: site.foundedYear,
              firstClub: site.firstClub,
              firstClubRegisteredOn: site.firstClubRegisteredOn,
            })}
          </p>
          <p className="hc-mast__cta">
            <HashLink to={pageHashById("o-nas/kim-jestesmy")}>{t("home.tiles.a.title")}</HashLink>
          </p>
        </div>
      </div>
      <div className="hc-index">
        <div className="hc-index__head">
          <h2 id="hc-news" className="hc-label">
            {t("home.newsTitle")}
          </h2>
          <HashLink to={viewHref({ name: "news" })}>{t("home.newsCta")}</HashLink>
        </div>
        {news.status === "loading" ? <p>{t("documents.loading")}</p> : null}
        {news.status === "error" ? <p>{t("home.tiles.loadError")}</p> : null}
        {news.status === "ready" && articles.length === 0 ? <p>{t("home.newsEmpty")}</p> : null}
        {articles.length > 0 ? (
          <ol className="hc-index__list">
            {articles.map((item, index) => (
              <li key={item.id}>
                <span className="hc-index__no">{String(index + 1).padStart(2, "0")}</span>
                <span>
                  <time dateTime={item.date}>{formatIsoDate(item.date)}</time>
                  <HashLink to={viewHref({ name: "article", pageId: "aktualnosci", slug: item.slug })}>
                    {item.title}
                  </HashLink>
                </span>
              </li>
            ))}
          </ol>
        ) : null}
      </div>
    </header>
  );
}

function Stats() {
  const { t } = useTranslation();

  return (
    <section className="hc-stats" aria-label={t("home.factsLabel")}>
      <ul className="container">
        {FACTS.map((fact) => (
          <li key={fact.id}>
            <p className="hc-stats__value">{t(`home.facts.${fact.id}.value`, fact.vars)}</p>
            <p className="hc-stats__label">{t(`home.facts.${fact.id}.label`, fact.vars)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Diary() {
  const { t } = useTranslation();
  const content = useContent<{ demo?: boolean; events?: Event[] }>("content/kalendarz.json");
  const missing = content.status === "error" && content.error.status === 404;
  const events = content.status === "ready" ? (content.data.events ?? []) : [];
  const upcoming = upcomingEvents(events).slice(0, 8);
  const demo = content.status === "ready" && (content.data.demo || events.some((event) => event.demo));
  const empty = content.status === "ready" && upcoming.length === 0;

  return (
    <section className="hc-block" aria-labelledby="hc-diary">
      <div className="container">
        <h2 id="hc-diary" className="hc-label">
          <HashLink to={viewHref({ name: "calendar" })}>{t("home.tiles.c.title")}</HashLink>
        </h2>
        {content.status === "loading" ? <p>{t("documents.loading")}</p> : null}
        {content.status === "error" && !missing ? <p>{t("home.tiles.loadError")}</p> : null}
        {missing || empty ? <p>{t("home.tiles.c.empty")}</p> : null}
        {demo ? <p className="hc-note">{t("home.tiles.c.demo")}</p> : null}
        {upcoming.length > 0 ? (
          <ol className="hc-diary">
            {upcoming.map((event) => {
              const when = diaryWhen(event);
              return (
                <li key={event.id}>
                  <p className="hc-when">
                    <span className="hc-when__day">{when.day}</span>
                    <span className="hc-when__month">{when.month}</span>
                    <span className="visually-hidden">{formatEventRange(event)}</span>
                  </p>
                  <p className="hc-diary__title">
                    {event.title}
                    {event.location ? <span className="hc-diary__where">{event.location}</span> : null}
                  </p>
                </li>
              );
            })}
          </ol>
        ) : null}
      </div>
    </section>
  );
}

function Places() {
  const { t } = useTranslation();
  const regions = pagesInGroup("regions").filter((entry) => entry.id.includes("/"));

  return (
    <section className="hc-block" aria-labelledby="hc-places">
      <div className="container">
        <h2 id="hc-places" className="hc-label">
          <HashLink to={pageHashById("zrzeszenia")}>{t("home.tiles.e.title")}</HashLink>
        </h2>
        <p className="hc-note">{t("home.tiles.e.lead")}</p>
        <p className="hc-places">
          {regions.map((region, index) => (
            <Fragment key={region.id}>
              {index > 0 ? (
                <span className="hc-dot" aria-hidden="true">
                  {" · "}
                </span>
              ) : null}
              <HashLink to={pageHashById(region.id)}>{t(region.titleKey)}</HashLink>
            </Fragment>
          ))}
        </p>
      </div>
    </section>
  );
}

function shelfRows(content: ContentState<DocumentFile>): DocumentRecord[] | "loading" | "error" {
  if (content.status === "ready") return content.data.documents.slice(0, 4);
  if (content.status === "error") return "error";
  return "loading";
}

function FileShelf() {
  const { t } = useTranslation();
  const announcements = useContent<DocumentFile>("content/komunikaty.json");
  const regulations = useContent<DocumentFile>("content/regulaminy.json");
  const notice = shelfRows(announcements);
  const rules = shelfRows(regulations);
  const loading = notice === "loading" || rules === "loading";
  const rows = [
    ...(Array.isArray(notice)
      ? notice.map((doc) => ({ ...doc, tag: tagOf(doc.kind, t("home.chronicle.announcement"), t) }))
      : []),
    ...(Array.isArray(rules)
      ? rules.map((doc) => ({ ...doc, tag: tagOf(doc.kind, t("home.chronicle.regulation"), t) }))
      : []),
  ];

  return (
    <section className="hc-block" aria-labelledby="hc-file">
      <div className="container">
        <h2 id="hc-file" className="hc-label">
          {t("home.chronicle.file")}
        </h2>
        {loading ? <p>{t("documents.loading")}</p> : null}
        {notice === "error" ? <p>{t("home.tiles.loadError")}</p> : null}
        {rules === "error" ? <p>{t("home.tiles.loadError")}</p> : null}
        {Array.isArray(notice) && notice.length === 0 ? <p>{t("home.tiles.d.empty")}</p> : null}
        {Array.isArray(rules) && rules.length === 0 ? <p>{t("home.tiles.g.empty")}</p> : null}
        {rows.length > 0 ? (
          <ol className="hc-file">
            {rows.map((doc) => (
              <li key={`${doc.tag}-${doc.id}`}>
                <span className="hc-file__tag">{doc.tag}</span>
                <a href={doc.url} target="_blank" rel="noopener noreferrer">
                  {doc.title}
                  <span className="visually-hidden"> {t("documents.download")}</span>
                </a>
              </li>
            ))}
          </ol>
        ) : null}
        <p className="hc-file__more">
          <HashLink to={viewHref({ name: "announcements" })}>{t("nav.announcements")}</HashLink>
          <span className="hc-dot" aria-hidden="true">
            {" · "}
          </span>
          <HashLink to={viewHref({ name: "regulations" })}>{t("nav.regulations")}</HashLink>
        </p>
      </div>
    </section>
  );
}

function Close() {
  const { t } = useTranslation();

  return (
    <div className="hc-close">
      <section className="hc-program" aria-labelledby="hc-program">
        <div className="container">
          <a href={site.programKlub} target="_blank" rel="noopener noreferrer">
            <img src={assets.programKlub} alt="" width={490} height={433} />
            <span>
              <h2 id="hc-program">{t("home.tiles.b.title")}</h2>
              <p>
                {t("home.tiles.b.lead")}
                <span className="visually-hidden"> {t("home.quick.newTab")}</span>
              </p>
            </span>
          </a>
        </div>
      </section>
      <section className="container hc-block" aria-labelledby="hc-quick">
        <h2 id="hc-quick" className="hc-label">
          {t("home.quickTitle")}
        </h2>
        <ul className="hc-quick">
          <li>
            <HashLink to={pageHashById("do-pobrania/ubezpieczenia")}>{t("home.quick.insurance")}</HashLink>
          </li>
          <li>
            <HashLink to={pageHashById("do-pobrania/druki")}>{t("home.quick.forms")}</HashLink>
          </li>
          <li>
            <HashLink to={pageHashById("do-pobrania/druki")}>{t("home.quick.pnwm")}</HashLink>
          </li>
          <li>
            <a href={links.childProtectionStandards} target="_blank" rel="noopener noreferrer">
              {t("home.quick.children")}
              <span className="visually-hidden"> {t("home.quick.newTab")}</span>
            </a>
          </li>
          <li>
            <a href={links.organizerApplications} target="_blank" rel="noopener noreferrer">
              {t("home.quick.organizer")}
              <span className="visually-hidden"> {t("home.quick.newTab")}</span>
            </a>
          </li>
        </ul>
      </section>
      <section className="container hc-block hc-partners" aria-labelledby="hc-partners">
        <h2 id="hc-partners" className="hc-label">
          {t("partners.label")}
        </h2>
        <PartnerStrip />
      </section>
    </div>
  );
}

export function HomeVariantC() {
  const news = useContent<NewsIndexFile>(NEWS_INDEX);

  return (
    <main id="main" tabIndex={-1} className="home-c">
      <Spread news={news} />
      <Stats />
      <Diary />
      <Places />
      <FileShelf />
      <Close />
    </main>
  );
}
