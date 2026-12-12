import { Fragment, useState, type SyntheticEvent } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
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
import "@/styles/home-c.css";

const SLABS = [
  { id: "clubs", tone: "green", vars: { count: site.clubsApproxThousands } },
  { id: "years", tone: "yellow", vars: { count: yearsActive() } },
  { id: "olympians", tone: "red", vars: { count: site.olympiansMin } },
] as const;

function dayMonth(event: Event) {
  const start = fromIso(event.startDate);
  const day = new Intl.DateTimeFormat("pl-PL", { day: "numeric" }).format(start);
  const month = new Intl.DateTimeFormat("pl-PL", { month: "short" }).format(start).replace(".", "");
  return { day, month };
}

function Poster() {
  const { t } = useTranslation();
  const lines = site.name.split(" ");
  const slide = heroSlides.find((item) => item.id === "basketball") ?? heroSlides[0];

  return (
    <header className="hc-poster">
      <div className="hc-poster__copy">
        <p className="hc-kicker">{t("home.kicker", { year: site.foundedYear })}</p>
        <h1 aria-label={t("home.title", { name: site.name })}>
          {lines.map((line, index) => (
            <Fragment key={line}>
              {index > 0 ? " " : null}
              <span className={cn("hc-line", index === lines.length - 1 && "hc-line--sun")}>{line}</span>
            </Fragment>
          ))}
        </h1>
        <p className="hc-poster__actions">
          <HashLink className="hc-btn" to={pageHashById("o-nas/kim-jestesmy")}>
            {t("home.tiles.a.title")}
          </HashLink>
          <a className="hc-btn hc-btn--ghost" href={site.programKlub} target="_blank" rel="noopener noreferrer">
            {t("home.tiles.b.title")}
            <span className="visually-hidden"> {t("home.quick.newTab")}</span>
          </a>
        </p>
      </div>
      <div className="hc-poster__photo">
        <img
          src={slide.src}
          alt={t(`home.hero.slides.${slide.id}`)}
          width={slide.width}
          height={slide.height}
          style={{ objectPosition: slide.focus }}
          fetchPriority="high"
          decoding="async"
        />
        <p className="hc-poster__year" aria-hidden="true">
          {site.foundedYear}
        </p>
        <p className="hc-poster__lower">
          {t("home.lead", {
            year: site.foundedYear,
            firstClub: site.firstClub,
            firstClubRegisteredOn: site.firstClubRegisteredOn,
          })}
        </p>
      </div>
    </header>
  );
}

function MarqueeList({ items, clone }: { items: NewsItem[]; clone?: boolean }) {
  return (
    <ul className={clone ? "hc-marquee__clone" : undefined} aria-hidden={clone || undefined}>
      {items.map((item) => (
        <li key={clone ? `copy-${item.id}` : item.id}>
          <HashLink
            tabIndex={clone ? -1 : undefined}
            to={viewHref({ name: "article", pageId: "aktualnosci", slug: item.slug })}
          >
            {item.title}
          </HashLink>
        </li>
      ))}
    </ul>
  );
}

function HeadlineMarquee({ news }: { news: ContentState<NewsIndexFile> }) {
  const { t } = useTranslation();
  const [paused, setPaused] = useState(false);
  const items = news.status === "ready" ? news.data.articles.slice(0, 8) : [];
  if (news.status !== "ready" || items.length === 0) return null;

  return (
    <div className={cn("hc-marquee", paused && "is-paused")} role="region" aria-label={t("home.poster.marqueeLabel")}>
      <button
        type="button"
        className="hc-marquee__toggle"
        aria-pressed={paused}
        aria-label={paused ? t("home.poster.marqueePlay") : t("home.poster.marqueePause")}
        onClick={() => setPaused((value) => !value)}
      >
        {paused ? <Play aria-hidden="true" size={18} /> : <Pause aria-hidden="true" size={18} />}
      </button>
      <div className="hc-marquee__viewport">
        <div className="hc-marquee__track">
          <MarqueeList items={items} />
          <MarqueeList items={items} clone />
        </div>
      </div>
    </div>
  );
}

function Scoreboard() {
  const { t } = useTranslation();

  return (
    <section className="hc-board" aria-labelledby="hc-facts">
      <h2 id="hc-facts" className="visually-hidden">
        {t("home.factsLabel")}
      </h2>
      {SLABS.map((slab) => (
        <div key={slab.id} className={cn("hc-slab", `hc-slab--${slab.tone}`)}>
          <p className="hc-slab__value">{t(`home.facts.${slab.id}.value`, slab.vars)}</p>
          <div>
            <p className="hc-slab__label">{t(`home.facts.${slab.id}.label`, slab.vars)}</p>
            {slab.id === "clubs" ? (
              <p className="hc-slab__note">
                {t("home.facts.members.value", { count: site.membersApproxThousands })}{" "}
                {t("home.facts.members.label", { count: site.membersApproxThousands })}
              </p>
            ) : null}
          </div>
        </div>
      ))}
    </section>
  );
}

function Ticket() {
  const { t } = useTranslation();
  const content = useContent<{ demo?: boolean; events?: Event[] }>("content/kalendarz.json");
  const missing = content.status === "error" && content.error.status === 404;
  const events = content.status === "ready" ? (content.data.events ?? []) : [];
  const upcoming = upcomingEvents(events);
  const next = upcoming[0];
  const later = upcoming.slice(1, 5);
  const demo = content.status === "ready" && (content.data.demo || events.some((event) => event.demo));
  const when = next ? dayMonth(next) : null;

  return (
    <section className="hc-events" aria-labelledby="hc-events">
      <div className="container hc-events__head">
        <h2 id="hc-events">{t("home.tiles.c.title")}</h2>
        <HashLink to={viewHref({ name: "calendar" })}>{t("nav.calendar")}</HashLink>
      </div>
      {content.status === "loading" ? <p className="container">{t("documents.loading")}</p> : null}
      {content.status === "error" && !missing ? <p className="container">{t("home.tiles.loadError")}</p> : null}
      {missing || (content.status === "ready" && !next) ? <p className="container">{t("home.tiles.c.empty")}</p> : null}
      {demo ? <p className="container hc-events__demo">{t("home.tiles.c.demo")}</p> : null}
      {next && when ? (
        <HashLink className="hc-ticket" to={viewHref({ name: "calendar" })}>
          <span className="hc-ticket__when">
            <span className="hc-ticket__day">{when.day}</span>
            <span className="hc-ticket__month">{when.month}</span>
          </span>
          <span className="hc-ticket__body">
            <span className="hc-ticket__title">{next.title}</span>
            {next.location ? <span className="hc-ticket__meta">{next.location}</span> : null}
            <span className="visually-hidden"> {formatEventRange(next)}</span>
            <span className="hc-ticket__go">{t("nav.calendar")}</span>
          </span>
        </HashLink>
      ) : null}
      {later.length > 0 ? (
        <div className="container">
          <h3 className="hc-events__later">{t("home.poster.later")}</h3>
          <ol className="hc-later">
            {later.map((event) => {
              const date = dayMonth(event);
              return (
                <li key={event.id}>
                  <span className="hc-later__when">
                    {date.day} {date.month}
                    <span className="visually-hidden"> {formatEventRange(event)}</span>
                  </span>
                  <span>
                    {event.title}
                    {event.location ? <span className="hc-later__meta">{event.location}</span> : null}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      ) : null}
    </section>
  );
}

function FeatureStory({ item }: { item: NewsItem }) {
  const [photo, setPhoto] = useState(false);

  return (
    <article className={cn("hc-feature", !photo && "hc-feature--text")}>
      <div className="hc-feature__copy">
        <p className="hc-feature__kicker">
          <span aria-hidden="true">01</span>
          <time dateTime={item.date}>{formatIsoDate(item.date)}</time>
        </p>
        <h3>
          <HashLink to={viewHref({ name: "article", pageId: "aktualnosci", slug: item.slug })}>
            {item.title}
          </HashLink>
        </h3>
      </div>
      {item.thumb ? (
        <div className="hc-feature__photo" hidden={!photo}>
          <img
            src={item.thumb}
            alt=""
            width={1200}
            height={800}
            decoding="async"
            onLoad={() => setPhoto(true)}
            onError={(event: SyntheticEvent<HTMLImageElement>) => {
              event.currentTarget.hidden = true;
              setPhoto(false);
            }}
          />
        </div>
      ) : null}
    </article>
  );
}

function NewsStack({ news }: { news: ContentState<NewsIndexFile> }) {
  const { t } = useTranslation();
  const latest = news.status === "ready" ? news.data.articles[0] : undefined;
  const rest = news.status === "ready" ? news.data.articles.slice(1, 5) : [];

  return (
    <section className="hc-news" aria-labelledby="hc-news">
      <h2 id="hc-news" className="visually-hidden">
        {t("home.newsTitle")}
      </h2>
      {news.status === "loading" ? <p className="container">{t("documents.loading")}</p> : null}
      {news.status === "error" ? <p className="container">{t("home.tiles.loadError")}</p> : null}
      {news.status === "ready" && !latest ? <p className="container">{t("home.newsEmpty")}</p> : null}
      {latest ? <FeatureStory item={latest} /> : null}
      {rest.length > 0 ? (
        <div className="container">
          <ol className="hc-index" start={2}>
            {rest.map((item, index) => (
              <li key={item.id}>
                <span className="hc-index__n" aria-hidden="true">
                  {String(index + 2).padStart(2, "0")}
                </span>
                <div>
                  <time dateTime={item.date}>{formatIsoDate(item.date)}</time>
                  <HashLink to={viewHref({ name: "article", pageId: "aktualnosci", slug: item.slug })}>
                    {item.title}
                  </HashLink>
                </div>
              </li>
            ))}
          </ol>
          <p className="hc-news__more">
            <HashLink to={viewHref({ name: "news" })}>{t("home.newsCta")}</HashLink>
          </p>
        </div>
      ) : null}
    </section>
  );
}

function DocGroup({
  id,
  file,
  title,
  href,
  emptyKey,
  tone,
}: {
  id: string;
  file: string;
  title: string;
  href: string;
  emptyKey: string;
  tone: "green" | "red";
}) {
  const { t } = useTranslation();
  const content = useContent<DocumentFile>(file);
  const items = content.status === "ready" ? content.data.documents.slice(0, 4) : [];

  return (
    <div className={cn("hc-docs__group", `hc-docs__group--${tone}`)}>
      <h3 id={id}>
        <HashLink to={href}>{title}</HashLink>
      </h3>
      {content.status === "loading" ? <p>{t("documents.loading")}</p> : null}
      {content.status === "error" ? <p>{t("home.tiles.loadError")}</p> : null}
      {content.status === "ready" && items.length === 0 ? <p>{t(emptyKey)}</p> : null}
      {items.length > 0 ? (
        <ul>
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
    </div>
  );
}

function Bulletin() {
  const { t } = useTranslation();

  return (
    <section className="hc-docs" aria-labelledby="hc-docs">
      <div className="container">
        <h2 id="hc-docs">{t("nav.downloads")}</h2>
        <DocGroup
          id="hc-announcements"
          file="content/komunikaty.json"
          title={t("home.tiles.d.title")}
          href={viewHref({ name: "announcements" })}
          emptyKey="home.tiles.d.empty"
          tone="green"
        />
        <DocGroup
          id="hc-regulations"
          file="content/regulaminy.json"
          title={t("home.tiles.g.title")}
          href={viewHref({ name: "regulations" })}
          emptyKey="home.tiles.g.empty"
          tone="red"
        />
      </div>
    </section>
  );
}

function RegionIndex() {
  const { t } = useTranslation();
  const regions = pagesInGroup("regions").filter((entry) => entry.id.includes("/"));

  return (
    <section className="hc-regions" aria-labelledby="hc-regions">
      <div className="container">
        <div className="hc-regions__head">
          <h2 id="hc-regions">
            <HashLink to={pageHashById("zrzeszenia")}>{t("home.tiles.e.title")}</HashLink>
          </h2>
          <p>{t("home.tiles.e.lead")}</p>
        </div>
        <ul className="hc-regions__list">
          {regions.map((region, index) => (
            <li key={region.id}>
              <HashLink to={pageHashById(region.id)}>
                <span className="hc-regions__n" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{t(region.titleKey)}</span>
              </HashLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Bands() {
  const { t } = useTranslation();

  return (
    <>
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
      <section className="hc-quick" aria-labelledby="hc-quick">
        <div className="container">
          <h2 id="hc-quick">{t("home.quickTitle")}</h2>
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
        </div>
      </section>
      <section className="container hc-partners" aria-labelledby="hc-partners">
        <h2 id="hc-partners">{t("partners.label")}</h2>
        <PartnerStrip />
      </section>
    </>
  );
}

export function HomeVariantC() {
  const news = useContent<NewsIndexFile>(NEWS_INDEX);

  return (
    <main id="main" tabIndex={-1} className="home-c">
      <Poster />
      <HeadlineMarquee news={news} />
      <div className="hc-tricolor" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <Scoreboard />
      <NewsStack news={news} />
      <Ticket />
      <Bulletin />
      <RegionIndex />
      <Bands />
    </main>
  );
}
