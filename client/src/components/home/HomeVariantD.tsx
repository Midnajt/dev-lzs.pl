import { Fragment } from "react";
import { useTranslation } from "react-i18next";
import { HashLink } from "@/components/layout/HashLink";
import { PartnerStrip } from "@/components/layout/PartnerStrip";
import { heroSlides } from "@/config/assets";
import { links } from "@/config/links";
import { pageHashById, pagesInGroup } from "@/config/pages";
import { site, yearsActive } from "@/config/site";
import { formatEventRange, fromIso, upcomingEvents } from "@/lib/calendar";
import type { Event } from "@/lib/content";
import { documentKinds, formatIsoDate, type DocumentFile, type DocumentRecord } from "@/lib/documents";
import { viewHref } from "@/lib/hash-view";
import { NEWS_INDEX, type NewsIndexFile } from "@/lib/news";
import { useContent, type ContentState } from "@/lib/use-content";
import "@/styles/home-d.css";

const FACTS = [
  { id: "clubs", vars: { count: site.clubsApproxThousands } },
  { id: "years", vars: { count: yearsActive() } },
  { id: "members", vars: { count: site.membersApproxThousands } },
  { id: "olympians", vars: { count: site.olympiansMin } },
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
  const seal = heroSlides.find((item) => item.id === "sailing") ?? heroSlides[0];
  const articles = news.status === "ready" ? news.data.articles.slice(0, 6) : [];

  return (
    <header className="hd-spread">
      <div className="hd-cover">
        <div className="hd-cover__top">
          <p className="hd-label">{t("home.kicker", { year: site.foundedYear })}</p>
          <img
            className="hd-seal"
            src={seal.src}
            alt={t(`home.hero.slides.${seal.id}`)}
            width={seal.width}
            height={seal.height}
            style={{ objectPosition: seal.focus }}
            decoding="async"
          />
        </div>
        <div className="hd-cover__bottom">
          <p className="hd-year" aria-hidden="true">
            {site.foundedYear}
          </p>
          <h1>{t("home.title", { name: site.name })}</h1>
          <p className="hd-lead">
            {t("home.lead", {
              year: site.foundedYear,
              firstClub: site.firstClub,
              firstClubRegisteredOn: site.firstClubRegisteredOn,
            })}
          </p>
          <p>
            <HashLink className="hd-cover__link" to={pageHashById("o-nas/kim-jestesmy")}>
              {t("home.tiles.a.title")}
            </HashLink>
          </p>
        </div>
      </div>
      <div className="hd-index">
        <div className="hd-index__head">
          <h2 id="hd-news" className="hd-label">
            {t("home.newsTitle")}
          </h2>
          <HashLink to={viewHref({ name: "news" })}>{t("home.newsCta")}</HashLink>
        </div>
        {news.status === "loading" ? <p>{t("documents.loading")}</p> : null}
        {news.status === "error" ? <p>{t("home.tiles.loadError")}</p> : null}
        {news.status === "ready" && articles.length === 0 ? <p>{t("home.newsEmpty")}</p> : null}
        {articles.length > 0 ? (
          <ol className="hd-index__list">
            {articles.map((item, index) => (
              <li key={item.id}>
                <span className="hd-index__no">{String(index + 1).padStart(2, "0")}</span>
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

function Ledger() {
  const { t } = useTranslation();

  return (
    <section className="hd-ledger" aria-label={t("home.factsLabel")}>
      <ul className="container">
        {FACTS.map((fact) => (
          <li key={fact.id}>
            <strong>{t(`home.facts.${fact.id}.value`, fact.vars)}</strong>{" "}
            {t(`home.facts.${fact.id}.label`, fact.vars)}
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
    <section className="hd-block" aria-labelledby="hd-diary">
      <div className="container">
        <h2 id="hd-diary" className="hd-label">
          <HashLink to={viewHref({ name: "calendar" })}>{t("home.tiles.c.title")}</HashLink>
        </h2>
        {content.status === "loading" ? <p>{t("documents.loading")}</p> : null}
        {content.status === "error" && !missing ? <p>{t("home.tiles.loadError")}</p> : null}
        {missing || empty ? <p>{t("home.tiles.c.empty")}</p> : null}
        {demo ? <p className="hd-note">{t("home.tiles.c.demo")}</p> : null}
        {upcoming.length > 0 ? (
          <ol className="hd-diary">
            {upcoming.map((event) => {
              const when = diaryWhen(event);
              return (
                <li key={event.id}>
                  <p className="hd-when">
                    <span className="hd-when__day">{when.day}</span>
                    <span className="hd-when__month">{when.month}</span>
                    <span className="visually-hidden">{formatEventRange(event)}</span>
                  </p>
                  <p className="hd-diary__title">
                    {event.title}
                    {event.location ? <span className="hd-diary__where">{event.location}</span> : null}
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
    <section className="hd-block" aria-labelledby="hd-places">
      <div className="container">
        <h2 id="hd-places" className="hd-label">
          <HashLink to={pageHashById("zrzeszenia")}>{t("home.tiles.e.title")}</HashLink>
        </h2>
        <p className="hd-note">{t("home.tiles.e.lead")}</p>
        <p className="hd-places">
          {regions.map((region, index) => (
            <Fragment key={region.id}>
              {index > 0 ? (
                <span className="hd-dot" aria-hidden="true">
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
    <section className="hd-block" aria-labelledby="hd-file">
      <div className="container">
        <h2 id="hd-file" className="hd-label">
          {t("home.chronicle.file")}
        </h2>
        {loading ? <p>{t("documents.loading")}</p> : null}
        {notice === "error" ? <p>{t("home.tiles.loadError")}</p> : null}
        {rules === "error" ? <p>{t("home.tiles.loadError")}</p> : null}
        {Array.isArray(notice) && notice.length === 0 ? <p>{t("home.tiles.d.empty")}</p> : null}
        {Array.isArray(rules) && rules.length === 0 ? <p>{t("home.tiles.g.empty")}</p> : null}
        {rows.length > 0 ? (
          <ol className="hd-file">
            {rows.map((doc) => (
              <li key={`${doc.tag}-${doc.id}`}>
                <span className="hd-file__tag">{doc.tag}</span>
                <a href={doc.url} target="_blank" rel="noopener noreferrer">
                  {doc.title}
                  <span className="visually-hidden"> {t("documents.download")}</span>
                </a>
              </li>
            ))}
          </ol>
        ) : null}
        <p className="hd-file__more">
          <HashLink to={viewHref({ name: "announcements" })}>{t("nav.announcements")}</HashLink>
          <span className="hd-dot" aria-hidden="true">
            {" · "}
          </span>
          <HashLink to={viewHref({ name: "regulations" })}>{t("nav.regulations")}</HashLink>
        </p>
      </div>
    </section>
  );
}

function Colophon() {
  const { t } = useTranslation();

  return (
    <div className="hd-close">
      <section className="container hd-block" aria-labelledby="hd-quick">
        <h2 id="hd-quick" className="hd-label">
          {t("home.quickTitle")}
        </h2>
        <ul className="hd-colophon">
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
        <p className="hd-program">
          <a href={site.programKlub} target="_blank" rel="noopener noreferrer">
            {t("home.tiles.b.title")}
            <span className="visually-hidden"> {t("home.quick.newTab")}</span>
          </a>
          <span className="hd-program__lead">{t("home.tiles.b.lead")}</span>
        </p>
      </section>
      <section className="container hd-block hd-partners" aria-labelledby="hd-partners">
        <h2 id="hd-partners" className="hd-label">
          {t("partners.label")}
        </h2>
        <PartnerStrip />
      </section>
    </div>
  );
}

export function HomeVariantD() {
  const news = useContent<NewsIndexFile>(NEWS_INDEX);

  return (
    <main id="main" tabIndex={-1} className="home-d">
      <Spread news={news} />
      <Ledger />
      <Diary />
      <Places />
      <FileShelf />
      <Colophon />
    </main>
  );
}
