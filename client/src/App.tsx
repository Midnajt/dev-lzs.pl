import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { DevThemeBar } from "@/components/layout/DevThemeBar";
import { DocumentMeta } from "@/components/layout/DocumentMeta";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AnnouncementsPage } from "@/components/pages/AnnouncementsPage";
import { CalendarPage } from "@/components/pages/CalendarPage";
import { ContactPage } from "@/components/pages/ContactPage";
import { GalleriesPage } from "@/components/pages/GalleriesPage";
import { HomePage } from "@/components/pages/HomePage";
import { NewsPage } from "@/components/pages/NewsPage";
import { NotFoundPage } from "@/components/pages/NotFoundPage";
import { RegulationsPage } from "@/components/pages/RegulationsPage";
import { useHashView } from "@/lib/hash-view";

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
  switch (view.name) {
    case "home":
      return <HomePage />;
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
    case "notFound":
      return <NotFoundPage />;
  }
}

export default function App() {
  const { view, scrollTick } = useHashView();
  const { t } = useTranslation();

  useEffect(() => {
    scrollToHashTarget(view.anchor);
  }, [view.name, view.anchor, scrollTick]);

  return (
    <>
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
        <DevThemeBar />
        <Navbar />
      </div>
      <CurrentView />
      <Footer />
    </>
  );
}
