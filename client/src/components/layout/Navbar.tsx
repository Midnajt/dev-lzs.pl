import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { HashLink } from "@/components/layout/HashLink";
import { assets } from "@/config/assets";
import { useHashView, viewHref, type ViewName } from "@/lib/hash-view";
import { cn } from "@/lib/utils";

const NAV: { name: Exclude<ViewName, "notFound">; labelKey: string }[] = [
  { name: "home", labelKey: "nav.home" },
  { name: "news", labelKey: "nav.news" },
  { name: "announcements", labelKey: "nav.announcements" },
  { name: "regulations", labelKey: "nav.regulations" },
  { name: "calendar", labelKey: "nav.calendar" },
  { name: "galleries", labelKey: "nav.galleries" },
  { name: "contact", labelKey: "nav.contact" },
];

export function Navbar() {
  const { t } = useTranslation();
  const { view, scrollTick } = useHashView();
  const [open, setOpen] = useState(false);
  const [seenNav, setSeenNav] = useState(`${view.name}:${scrollTick}`);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const navKey = `${view.name}:${scrollTick}`;

  if (navKey !== seenNav) {
    setSeenNav(navKey);
    setOpen(false);
  }

  useEffect(() => {
    document.body.classList.toggle("nav-open", open);
    return () => document.body.classList.remove("nav-open");
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="container site-header__bar">
        <HashLink className="site-header__logo" to={viewHref({ name: "home" })} aria-label={t("nav.home")}>
          <img src={assets.logo} alt="" />
        </HashLink>
        <button
          ref={toggleRef}
          type="button"
          className="site-header__toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" size={24} /> : <Menu aria-hidden="true" size={24} />}
          <span className="visually-hidden">{open ? t("nav.close") : t("nav.open")}</span>
        </button>
        <nav id="site-nav" className={cn("nav", open && "is-open")} aria-label={t("nav.label")}>
          {NAV.map((item) => (
            <HashLink
              key={item.name}
              to={viewHref({ name: item.name })}
              aria-current={view.name === item.name ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {t(item.labelKey)}
            </HashLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
