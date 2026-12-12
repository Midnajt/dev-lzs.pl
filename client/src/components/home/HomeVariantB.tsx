import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { HashLink } from "@/components/layout/HashLink";
import { PartnerStrip } from "@/components/layout/PartnerStrip";
import { assets, heroSlides } from "@/config/assets";
import { links } from "@/config/links";
import { pageHashById, pagesInGroup } from "@/config/pages";
import { site, yearsActive } from "@/config/site";
import { formatEventRange, fromIso, upcomingEvents } from "@/lib/calendar";
import type { Event } from "@/lib/content";
import { formatIsoDate, type DocumentFile } from "@/lib/documents";
import { viewHref } from "@/lib/hash-view";
import { NEWS_INDEX, type NewsIndexFile, type NewsItem } from "@/lib/news";
import { useContent, type ContentState } from "@/lib/use-content";
import { cn } from "@/lib/utils";
import "@/styles/home-b.css";

const FACTS = [
  { id: "clubs", vars: { count: site.clubsApproxThousands } },
  { id: "years", vars: { count: yearsActive() } },
  { id: "members", vars: { count: site.membersApproxThousands } },
  { id: "olympians", vars: { count: site.olympiansMin } },
  { id: "medals", vars: {} },
] as const;

function laneWhen(event: Event) {
  const start = fromIso(event.startDate);
  const day = new Intl.DateTimeFormat("pl-PL", { day: "numeric" }).format(start);
  const month = new Intl.DateTimeFormat("pl-PL", { month: "short" }).format(start).replace(".", "");
  const endIso = event.endDate && event.endDate !== event.startDate ? event.endDate : null;
  if (!endIso) return `${day} ${month}`;
  const end = fromIso(endIso);
  const endDay = new Intl.DateTimeFormat("pl-PL", { day: "numeric" }).format(end);
  const endMonth = new Intl.DateTimeFormat("pl-PL", { month: "short" }).format(end).replace(".", "");
  if (month === endMonth) return `${day}–${endDay} ${month}`;
  return `${day} ${month} – ${endDay} ${endMonth}`;
}

function DocColumn({
  id,
  file,
  title,
  href,
  emptyKey,
}: {
  id: string;
  file: string;
  title: string;
  href: string;
  emptyKey: string;
}) {
  const { t } = useTranslation();
  const content = useContent<DocumentFile>(file);
  const items = content.status === "ready" ? content.data.documents.slice(0, 4) : [];

  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="hb-label">
        <HashLink to={href}>{title}</HashLink>
      </h2>
      {content.status === "loading" ? <p>{t("documents.loading")}</p> : null}
      {content.status === "error" ? <p>{t("home.tiles.loadError")}</p> : null}
      {content.status === "ready" && items.length === 0 ? <p>{t(emptyKey)}</p> : null}
      {items.length > 0 ? (
        <ul className="hb-docs">
          {items.map((doc) => (
            <li key={doc.id}>
              <a href={doc.url} target="_blank" rel="noopener noreferrer">
                <span>{doc.title}</span>
                <span className="visually-hidden"> {t("documents.download")}</span>
                <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

function NewsIndex({ items }: { items: NewsItem[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="hb-index">
      {items.map((item) => (
        <li key={item.id}>
          <time dateTime={item.date}>{formatIsoDate(item.date)}</time>
          <HashLink to={viewHref({ name: "article", pageId: "aktualnosci", slug: item.slug })}>{item.title}</HashLink>
        </li>
      ))}
    </ul>
  );
}

function NewsBlock({ news }: { news: ContentState<NewsIndexFile> }) {
  const { t } = useTranslation();
  const latest = news.status === "ready" ? news.data.articles[0] : undefined;
  const rest = news.status === "ready" ? news.data.articles.slice(1, 4) : [];

  return (
    <section className="hb-news" aria-labelledby="hb-news">
      <div className="container">
        <h2 id="hb-news" className="hb-label">
          {t("home.newsTitle")}
        </h2>
        {news.status === "loading" ? <p>{t("documents.loading")}</p> : null}
        {news.status === "error" ? <p>{t("home.tiles.loadError")}</p> : null}
        {news.status === "ready" && !latest ? <p>{t("home.newsEmpty")}</p> : null}
        {latest ? (
          <article className={cn("hb-feature", !latest.thumb && "hb-feature--text")}>
            {latest.thumb ? (
              <div className="hb-feature__photo">
                <img
                  src={latest.thumb}
                  alt=""
                  width={1200}
                  height={750}
                  decoding="async"
                  onError={(event) => {
                    event.currentTarget.hidden = true;
                  }}
                />
              </div>
            ) : null}
            <div>
              <p className="hb-label">{formatIsoDate(latest.date)}</p>
              <h3>
                <HashLink to={viewHref({ name: "article", pageId: "aktualnosci", slug: latest.slug })}>
                  {latest.title}
                </HashLink>
              </h3>
              {latest.excerpt ? <p>{latest.excerpt}</p> : null}
            </div>
          </article>
        ) : null}
        <NewsIndex items={rest} />
        <p className="hb-more">
          <HashLink to={viewHref({ name: "news" })}>{t("home.newsCta")}</HashLink>
        </p>
      </div>
    </section>
  );
}

function EventLane() {
  const { t } = useTranslation();
  const content = useContent<{ demo?: boolean; events?: Event[] }>("content/kalendarz.json");
  const missing = content.status === "error" && content.error.status === 404;
  const events = content.status === "ready" ? (content.data.events ?? []) : [];
  const upcoming = upcomingEvents(events).slice(0, 6);
  const demo = content.status === "ready" && (content.data.demo || events.some((event) => event.demo));
  const empty = content.status === "ready" && upcoming.length === 0;

  return (
    <section className="hb-lane" aria-labelledby="hb-events">
      <div className="container hb-lane__head">
        <h2 id="hb-events" className="hb-label hb-label--lime">
          {t("home.tiles.c.title")}
        </h2>
        <HashLink to={viewHref({ name: "calendar" })}>{t("nav.calendar")}</HashLink>
      </div>
      {content.status === "loading" ? <p className="container">{t("documents.loading")}</p> : null}
      {content.status === "error" && !missing ? <p className="container">{t("home.tiles.loadError")}</p> : null}
      {missing || empty ? <p className="container">{t("home.tiles.c.empty")}</p> : null}
      {demo ? <p className="container hb-lane__demo">{t("home.tiles.c.demo")}</p> : null}
      {upcoming.length > 0 ? (
        <div className="hb-lane__frame">
          <ul className="hb-lane__scroller">
            {upcoming.map((event) => (
              <li key={event.id}>
                <p className="hb-lane__when">
                  {laneWhen(event)}
                  <span className="visually-hidden"> {formatEventRange(event)}</span>
                </p>
                <p className="hb-lane__title">{event.title}</p>
                {event.location ? <p className="hb-lane__meta">{event.location}</p> : null}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}

export function HomeVariantB() {
  const { t } = useTranslation();
  const news = useContent<NewsIndexFile>(NEWS_INDEX);
  const regions = pagesInGroup("regions").filter((entry) => entry.id.includes("/"));
  const slide = heroSlides[0];

  return (
    <main id="main" tabIndex={-1} className="home-b">
      <header className="hb-mast">
        <div className="hb-mast__media">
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
        <div className="container hb-mast__copy">
          <p className="hb-kicker">{t("home.kicker", { year: site.foundedYear })}</p>
          <h1>{t("home.title", { name: site.name })}</h1>
          <p className="lead">
            {t("home.lead", {
              year: site.foundedYear,
              firstClub: site.firstClub,
              firstClubRegisteredOn: site.firstClubRegisteredOn,
            })}
          </p>
          <p className="hb-mast__cta">
            <HashLink to={pageHashById("o-nas/kim-jestesmy")}>{t("home.tiles.a.title")}</HashLink>
          </p>
        </div>
      </header>

      <section className="hb-stats" aria-label={t("home.factsLabel")}>
        <ul className="container">
          {FACTS.map((fact) => (
            <li key={fact.id}>
              <p className="hb-stats__value">{t(`home.facts.${fact.id}.value`, fact.vars)}</p>
              <p className="hb-stats__label">{t(`home.facts.${fact.id}.label`, fact.vars)}</p>
            </li>
          ))}
        </ul>
      </section>

      <NewsBlock news={news} />
      <EventLane />

      <div className="hb-sheets">
        <div className="container hb-split">
          <DocColumn
            id="hb-announcements"
            file="content/komunikaty.json"
            title={t("home.tiles.d.title")}
            href={viewHref({ name: "announcements" })}
            emptyKey="home.tiles.d.empty"
          />
          <DocColumn
            id="hb-regulations"
            file="content/regulaminy.json"
            title={t("home.tiles.g.title")}
            href={viewHref({ name: "regulations" })}
            emptyKey="home.tiles.g.empty"
          />
        </div>
        <section className="container hb-regions" aria-labelledby="hb-regions">
          <h2 id="hb-regions" className="hb-label">
            <HashLink to={pageHashById("zrzeszenia")}>{t("home.tiles.e.title")}</HashLink>
          </h2>
          <p>{t("home.tiles.e.lead")}</p>
          <ul>
            {regions.map((region) => (
              <li key={region.id}>
                <HashLink to={pageHashById(region.id)}>{t(region.titleKey)}</HashLink>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="hb-program" aria-labelledby="hb-program">
        <div className="container">
          <a href={site.programKlub} target="_blank" rel="noopener noreferrer">
            <img src={assets.programKlub} alt="" width={490} height={433} />
            <span>
              <h2 id="hb-program">{t("home.tiles.b.title")}</h2>
              <p>
                {t("home.tiles.b.lead")}
                <span className="visually-hidden"> {t("home.quick.newTab")}</span>
              </p>
            </span>
          </a>
        </div>
      </section>

      <div className="hb-close">
        <section className="container hb-quick" aria-labelledby="hb-quick">
          <h2 id="hb-quick" className="hb-label">
            {t("home.quickTitle")}
          </h2>
          <ul>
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

        <section className="container hb-partners" aria-labelledby="hb-partners">
          <h2 id="hb-partners" className="hb-label">
            {t("partners.label")}
          </h2>
          <PartnerStrip />
        </section>
      </div>
    </main>
  );
}
