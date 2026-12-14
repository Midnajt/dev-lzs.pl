import { lazy, Suspense, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { MotionConfig } from "motion/react";
import { AccessibilityToolbar } from "@/components/layout/AccessibilityToolbar";
import { DocumentMeta } from "@/components/layout/DocumentMeta";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { VariantBar } from "@/components/layout/VariantBar";
import { AnnouncementsPage } from "@/components/pages/AnnouncementsPage";
import { ContactPage } from "@/components/pages/ContactPage";
import { HomePage } from "@/components/pages/HomePage";
import { NewsPage } from "@/components/pages/NewsPage";
import { NotFoundPage } from "@/components/pages/NotFoundPage";
import { RegulationsPage } from "@/components/pages/RegulationsPage";
import { StubPage } from "@/components/pages/StubPage";
import { UiPage } from "@/components/pages/UiPage";
import { SectionTransition } from "@/components/motion/SectionTransition";
import { useHashView } from "@/lib/hash-view";
import { sectionKeyOf } from "@/lib/section-key";

/** Podczas redesignu home wszystkie inne widoki pokazują stub. Wyłącz, gdy wrócimy do treści. */
const SHOW_UNDER_CONSTRUCTION = true;

const loadArticle = () => import("@/components/pages/ArticlePage");
const loadCalendar = () => import("@/components/pages/CalendarPage");
const loadGalleries = () => import("@/components/pages/GalleriesPage");
const loadContentPage = () => import("@/components/pages/ContentPage");
const ArticlePage = lazy(() => loadArticle().then((module) => ({ default: module.ArticlePage })));
const CalendarPage = lazy(() => loadCalendar().then((module) => ({ default: module.CalendarPage })));
const GalleriesPage = lazy(() => loadGalleries().then((module) => ({ default: module.GalleriesPage })));
const ContentPage = lazy(() => loadContentPage().then((module) => ({ default: module.ContentPage })));

function LoadingView() {
  const { t } = useTranslation();
  return (
    <main id="main" tabIndex={-1} className="page">
      <div className="container">
        <p aria-live="polite">{t("documents.loading")}</p>
      </div>
    </main>
  );
}

function scrollToHashTarget(anchor: string | undefined) {
  const behavior: ScrollBehavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "instant"
    : "smooth";
  const el = anchor ? document.getElementById(anchor) : null;
  if (!el) {
    window.scrollTo({ top: 0, left: 0, behavior });
    return;
  }
  el.scrollIntoView({ block: "start", behavior });
}

function CurrentView() {
  const { view } = useHashView();
  if (view.name === "home") return <HomePage />;
  if (view.name === "ui") return <UiPage />;
  if (SHOW_UNDER_CONSTRUCTION) return <StubPage titleKey="stub.title" />;

  switch (view.name) {
    case "news":
      return <NewsPage />;
    case "announcements":
      return <AnnouncementsPage />;
    case "regulations":
      return <RegulationsPage />;
    case "calendar":
      return <CalendarPage />;
    case "galleries":
      return <GalleriesPage />;
    case "contact":
      return <ContactPage />;
    case "page":
      return <ContentPage />;
    case "article":
      return <ArticlePage />;
    case "notFound":
      return <NotFoundPage />;
  }
}

export default function App() {
  const { view, scrollTick } = useHashView();
  const { name, pageId, slug, anchor } = view;
  const { t } = useTranslation();
  const skipFocus = useRef(true);
  const sectionRef = useRef(sectionKeyOf(view));

  useEffect(() => {
    const preload = () => {
      void loadArticle();
      void loadCalendar();
      void loadGalleries();
      void loadContentPage();
    };
    if (typeof window.requestIdleCallback === "function") {
      const handle = window.requestIdleCallback(preload, { timeout: 4000 });
      return () => window.cancelIdleCallback(handle);
    }
    const handle = setTimeout(preload, 2000);
    return () => clearTimeout(handle);
  }, []);

  useEffect(() => {
    const section = sectionKeyOf({ name, pageId });
    const changed = sectionRef.current !== section;
    const skip = skipFocus.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const delay = !skip && changed && !reduced ? 220 : 0;
    const handle = window.setTimeout(() => {
      sectionRef.current = section;
      skipFocus.current = false;
      scrollToHashTarget(anchor);
      if (skip || anchor) return;
      const heading = document.querySelector("#main h1");
      if (!(heading instanceof HTMLElement)) return;
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }, delay);
    return () => window.clearTimeout(handle);
  }, [name, pageId, slug, anchor, scrollTick]);

  return (
    <MotionConfig reducedMotion="user">
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById("main")?.focus();
        }}
      >
        {t("skip")}
      </a>
      <DocumentMeta view={view} />
      <div className="site-chrome">
        <div className="site-chrome__enter">
          <VariantBar />
          <Navbar />
        </div>
      </div>
      <SectionTransition sectionKey={sectionKeyOf(view)}>
        <Suspense fallback={<LoadingView />}>
          <CurrentView />
        </Suspense>
      </SectionTransition>
      <Footer />
      <AccessibilityToolbar />
    </MotionConfig>
  );
}
