import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { HomeVariantB } from "@/components/home/HomeVariantB";
import { HomeVariantC } from "@/components/home/HomeVariantC";
import { HomeVariantD } from "@/components/home/HomeVariantD";
import { useHomeVariant } from "@/lib/home-variant";
import { HomeHero } from "@/components/home/HomeHero";
import { HashLink } from "@/components/layout/HashLink";
import { PartnerStrip } from "@/components/layout/PartnerStrip";
import { NewsCard } from "@/components/news/NewsCard";
import { BentoTile } from "@/components/motion/BentoTile";
import { MotionGrid, type MotionTile } from "@/components/motion/MotionGrid";
import { assets } from "@/config/assets";
import { links } from "@/config/links";
import { pageHashById, pagesInGroup } from "@/config/pages";
import { site, yearsActive } from "@/config/site";
import { formatEventRange, upcomingEvents } from "@/lib/calendar";
import type { Event } from "@/lib/content";
import { formatIsoDate, type DocumentFile } from "@/lib/documents";
import { viewHref } from "@/lib/hash-view";
import { NEWS_INDEX, type NewsIndexFile } from "@/lib/news";
import { useContent, type ContentState } from "@/lib/use-content";
import "@/styles/bento.css";
import "@/styles/news.css";

const FACTS = [
  { id: "clubs", vars: { count: site.clubsApproxThousands } },
  { id: "years", vars: { count: yearsActive() } },
  { id: "members", vars: { count: site.membersApproxThousands } },
  { id: "olympians", vars: { count: site.olympiansMin } },
  { id: "medals", vars: {} },
] as const;

function seenHomeBento() {
  try {
    return sessionStorage.getItem("lzs-home-bento") === "1";
  } catch {
    return false;
  }
}

function DocumentPeek({ file, emptyKey }: { file: string; emptyKey: string }) {
  const { t } = useTranslation();
  const content = useContent<DocumentFile>(file);
  if (content.status === "loading") return <p>{t("documents.loading")}</p>;
  if (content.status === "error") return <p>{t("home.tiles.loadError")}</p>;
  const items = content.data.documents.slice(0, 3);
  if (items.length === 0) return <p>{t(emptyKey)}</p>;
  return (
    <ul className="bento-tile__list">
      {items.map((doc) => (
        <li key={doc.id}>
          <a href={doc.url} target="_blank" rel="noopener noreferrer">
            {doc.title}
            <span className="visually-hidden"> {t("documents.download")}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function CalendarPeek() {
  const { t } = useTranslation();
  const content = useContent<{ demo?: boolean; events?: Event[] }>("content/kalendarz.json");
  if (content.status === "loading") return <p>{t("documents.loading")}</p>;
  const missing = content.status === "error" && content.error.status === 404;
  if (content.status === "error" && !missing) return <p>{t("home.tiles.loadError")}</p>;
  const events = content.status === "ready" ? (content.data.events ?? []) : [];
  const upcoming = upcomingEvents(events).slice(0, 3);
  const demo = content.status === "ready" && (content.data.demo || events.some((event) => event.demo));
  if (missing || upcoming.length === 0) return <p>{t("home.tiles.c.empty")}</p>;
  return (
    <>
      {demo ? <p>{t("home.tiles.c.demo")}</p> : null}
      <ul className="bento-tile__list bento-tile__list--dated">
        {upcoming.map((event) => (
          <li key={event.id}>
            <span className="bento-tile__date">{formatEventRange(event)}</span>
            {event.title}
          </li>
        ))}
      </ul>
    </>
  );
}

function FeaturedNews({ news }: { news: ContentState<NewsIndexFile> }) {
  const { t } = useTranslation();
  const latest = news.status === "ready" ? news.data.articles[0] : undefined;
  if (!latest) {
    return (
      <BentoTile tone="sage" href={viewHref({ name: "news" })}>
        <span className="bento-tile__kicker">{t("home.tiles.f.kicker")}</span>
        <h2>{t("home.tiles.f.title")}</h2>
        <p>{news.status === "loading" ? t("documents.loading") : t("home.tiles.f.empty")}</p>
      </BentoTile>
    );
  }
  return (
    <BentoTile
      tone="forest"
      href={viewHref({ name: "article", pageId: "aktualnosci", slug: latest.slug })}
      className={latest.thumb ? "bento-tile--photo" : undefined}
    >
      {latest.thumb ? <img src={latest.thumb} alt="" /> : null}
      <span className="bento-tile__scrim">
        <span className="bento-tile__kicker">
          {t("home.tiles.f.kicker")} · {formatIsoDate(latest.date)}
        </span>
        <h2>{latest.title}</h2>
      </span>
    </BentoTile>
  );
}

function LatestNews({ news }: { news: ContentState<NewsIndexFile> }) {
  const { t } = useTranslation();
  if (news.status === "loading" || news.status === "idle") return <p>{t("documents.loading")}</p>;
  if (news.status === "error") return <p>{t("home.tiles.loadError")}</p>;
  const items = news.data.articles.slice(1, 4);
  if (items.length === 0) return <p>{t("home.newsEmpty")}</p>;
  return (
    <ul className="news-grid">
      {items.map((item) => (
        <li key={item.id}>
          <NewsCard item={item} headingLevel={3} />
        </li>
      ))}
    </ul>
  );
}

function HomeVariantA() {
  const { t } = useTranslation();
  const news = useContent<NewsIndexFile>(NEWS_INDEX);
  const regions = pagesInGroup("regions").filter((entry) => entry.id.includes("/"));
  const tiles: MotionTile[] = [
    {
      id: "poznaj",
      className: "tile--hero",
      content: (
        <BentoTile tone="forest" href={pageHashById("o-nas/kim-jestesmy")} className="bento-tile--photo">
          <img src={assets.spala} alt={t("home.tiles.a.imageAlt")} />
          <span className="bento-tile__scrim">
            <span className="bento-tile__kicker">{t("home.tiles.a.kicker")}</span>
            <h2>{t("home.tiles.a.title")}</h2>
            <p>{t("home.tiles.a.lead")}</p>
          </span>
        </BentoTile>
      ),
    },
    {
      id: "program-klub",
      className: "tile--wide",
      content: (
        <BentoTile tone="lime" href={site.programKlub} external className="bento-tile--mark">
          <img src={assets.programKlub} alt="" />
          <span className="bento-tile__kicker">{t("home.tiles.b.kicker")}</span>
          <h2>{t("home.tiles.b.title")}</h2>
          <p>
            {t("home.tiles.b.lead")}
            <span className="visually-hidden"> {t("home.quick.newTab")}</span>
          </p>
        </BentoTile>
      ),
    },
    {
      id: "kalendarz",
      content: (
        <BentoTile tone="green">
          <h2>
            <HashLink to={viewHref({ name: "calendar" })}>{t("home.tiles.c.title")}</HashLink>
          </h2>
          <CalendarPeek />
        </BentoTile>
      ),
    },
    {
      id: "komunikaty",
      content: (
        <BentoTile tone="sage">
          <h2>
            <HashLink to={viewHref({ name: "announcements" })}>{t("home.tiles.d.title")}</HashLink>
          </h2>
          <DocumentPeek file="content/komunikaty.json" emptyKey="home.tiles.d.empty" />
        </BentoTile>
      ),
    },
    {
      id: "zrzeszenia",
      content: (
        <BentoTile tone="green">
          <h2>
            <HashLink to={pageHashById("zrzeszenia")}>{t("home.tiles.e.title")}</HashLink>
          </h2>
          <p>{t("home.tiles.e.lead")}</p>
          <ul className="bento-tile__list bento-tile__list--regions">
            {regions.map((region) => (
              <li key={region.id}>
                <HashLink to={pageHashById(region.id)}>{t(region.titleKey)}</HashLink>
              </li>
            ))}
          </ul>
        </BentoTile>
      ),
    },
    {
      id: "aktualnosc",
      className: "tile--wide",
      content: <FeaturedNews news={news} />,
    },
    {
      id: "regulaminy",
      content: (
        <BentoTile tone="lime">
          <h2>
            <HashLink to={viewHref({ name: "regulations" })}>{t("home.tiles.g.title")}</HashLink>
          </h2>
          <DocumentPeek file="content/regulaminy.json" emptyKey="home.tiles.g.empty" />
        </BentoTile>
      ),
    },
  ];

  return (
    <main id="main" tabIndex={-1} className="page page--home">
      <HomeHero />
      <div className="container">
        <p className="home-intro__kicker">{t("home.kicker", { year: site.foundedYear })}</p>
        <h1>{t("home.title", { name: site.name })}</h1>
        <p className="lead">
          {t("home.lead", {
            year: site.foundedYear,
            firstClub: site.firstClub,
            firstClubRegisteredOn: site.firstClubRegisteredOn,
          })}
        </p>
        <MotionGrid sectionKey="home" tiles={tiles} firstVisit={!seenHomeBento()} />

        <section className="home-block" aria-labelledby="home-about">
          <h2 id="home-about">{t("home.aboutTitle")}</h2>
          <ul className="home-facts" aria-label={t("home.factsLabel")}>
            {FACTS.map((fact) => (
              <li key={fact.id}>
                <p className="home-facts__value">{t(`home.facts.${fact.id}.value`, fact.vars)}</p>
                <p className="home-facts__label">{t(`home.facts.${fact.id}.label`, fact.vars)}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="home-block" aria-labelledby="home-news">
          <h2 id="home-news">{t("home.newsTitle")}</h2>
          <LatestNews news={news} />
          <p className="page__actions">
            <HashLink className="btn" to={viewHref({ name: "news" })}>
              {t("home.newsCta")}
            </HashLink>
          </p>
        </section>

        <section className="home-block" aria-labelledby="home-quick">
          <h2 id="home-quick">{t("home.quickTitle")}</h2>
          <ul className="quick-links">
            <li>
              <HashLink className="btn" to={pageHashById("do-pobrania/ubezpieczenia")}>
                {t("home.quick.insurance")}
              </HashLink>
            </li>
            <li>
              <HashLink className="btn" to={pageHashById("do-pobrania/druki")}>
                {t("home.quick.forms")}
              </HashLink>
            </li>
            <li>
              <HashLink className="btn" to={pageHashById("do-pobrania/druki")}>
                {t("home.quick.pnwm")}
              </HashLink>
            </li>
            <li>
              <a className="btn" href={links.childProtectionStandards} target="_blank" rel="noopener noreferrer">
                {t("home.quick.children")}
                <span className="visually-hidden"> {t("home.quick.newTab")}</span>
              </a>
            </li>
            <li>
              <a className="btn" href={links.organizerApplications} target="_blank" rel="noopener noreferrer">
                {t("home.quick.organizer")}
                <span className="visually-hidden"> {t("home.quick.newTab")}</span>
              </a>
            </li>
          </ul>
        </section>

        <section className="home-block" aria-labelledby="home-partners">
          <h2 id="home-partners">{t("partners.label")}</h2>
          <PartnerStrip />
        </section>
      </div>
    </main>
  );
}

export function HomePage() {
  const variant = useHomeVariant();
  const seen = useRef(variant);

  useEffect(() => {
    if (seen.current === variant) return;
    seen.current = variant;
    const behavior: ScrollBehavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth";
    window.scrollTo({ top: 0, left: 0, behavior });
    const heading = document.querySelector("#main h1");
    if (!(heading instanceof HTMLElement)) return;
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }, [variant]);

  if (variant === "b") return <HomeVariantB />;
  if (variant === "c") return <HomeVariantC />;
  if (variant === "d") return <HomeVariantD />;
  return <HomeVariantA />;
}
