import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { HashLink } from "@/components/layout/HashLink";
import { assets } from "@/config/assets";
import { links } from "@/config/links";
import {
  findPage,
  menuGroups,
  pageHash,
  pagesInGroup,
  type MenuGroupId,
} from "@/config/pages";
import { site } from "@/config/site";
import { useHashView, viewHref } from "@/lib/hash-view";
import { cn } from "@/lib/utils";

const TOP = [
  { id: "", labelKey: "nav.home" },
  { id: "aktualnosci", labelKey: "nav.news" },
  { id: "komunikaty", labelKey: "nav.announcements" },
  { id: "regulaminy", labelKey: "nav.regulations" },
  { id: "kalendarz", labelKey: "nav.calendar" },
  { id: "galerie", labelKey: "nav.galleries" },
  { id: "kontakt", labelKey: "nav.contact" },
] as const;

export function Navbar() {
  const { t } = useTranslation();
  const { view, scrollTick } = useHashView();
  const [open, setOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<MenuGroupId | null>(null);
  const [seenNav, setSeenNav] = useState(`${view.pageId ?? view.name}:${scrollTick}`);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const groupBtnRefs = useRef<Partial<Record<MenuGroupId, HTMLButtonElement | null>>>({});
  const navKey = `${view.pageId ?? view.name}:${scrollTick}`;

  if (navKey !== seenNav) {
    setSeenNav(navKey);
    setOpen(false);
    setOpenGroup(null);
  }

  useEffect(() => {
    document.body.classList.toggle("nav-open", open);
    return () => document.body.classList.remove("nav-open");
  }, [open]);

  useEffect(() => {
    if (!openGroup) return;
    panelRef.current?.focus();
  }, [openGroup]);

  useEffect(() => {
    if (!openGroup) return;
    const onPointer = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpenGroup(null);
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [openGroup]);

  useEffect(() => {
    if (!open && !openGroup) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (openGroup) {
        const id = openGroup;
        setOpenGroup(null);
        groupBtnRefs.current[id]?.focus();
        return;
      }
      setOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, openGroup]);

  const current = view.pageId !== undefined ? findPage(view.pageId) : undefined;

  function topCurrent(id: string) {
    if (view.pageId === id) return true;
    if (id === "galerie" && view.pageId?.startsWith("galerie/")) return true;
    if (id === "aktualnosci" && view.name === "article") return true;
    return false;
  }

  return (
    <header className="site-header">
      <div className="container site-header__bar">
        <div className="site-header__brand">
          <HashLink className="site-header__logo" to={viewHref({ name: "home" })} aria-label={t("nav.home")}>
            <img src={assets.logo} alt="" />
          </HashLink>
          <a
            className="site-header__program"
            href={site.programKlub}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("nav.programKlubLogo")}
          >
            <img src={assets.programKlub} alt="" width={490} height={433} />
          </a>
        </div>
        <nav ref={navRef} id="site-nav" className={cn("nav", open && "is-open")} aria-label={t("nav.label")}>
          {TOP.map((item) => (
            <HashLink
              key={item.id || "home"}
              to={item.id ? `#/${item.id}` : "#"}
              aria-current={topCurrent(item.id) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {t(item.labelKey)}
            </HashLink>
          ))}
          {menuGroups.map((group) => {
            const expanded = openGroup === group.id;
            const active = current?.group === group.id;
            return (
              <div key={group.id} className={cn("nav__group", expanded && "is-open")}>
                <button
                  ref={(node) => {
                    groupBtnRefs.current[group.id] = node;
                  }}
                  type="button"
                  className="nav__group-btn"
                  aria-expanded={expanded}
                  aria-controls={`nav-panel-${group.id}`}
                  aria-current={active ? "true" : undefined}
                  onClick={() => setOpenGroup((value) => (value === group.id ? null : group.id))}
                >
                  {t(group.labelKey)}
                  <ChevronDown aria-hidden="true" size={16} />
                </button>
                <div
                  id={`nav-panel-${group.id}`}
                  ref={expanded ? panelRef : undefined}
                  className={cn("nav__panel", (group.id === "sport" || group.id === "regions") && "nav__panel--wide")}
                  hidden={!expanded}
                  tabIndex={-1}
                  aria-label={t(group.labelKey)}
                >
                  {pagesInGroup(group.id).map((entry) => (
                    <HashLink
                      key={entry.id}
                      to={pageHash(entry)}
                      aria-current={view.pageId === entry.id ? "page" : undefined}
                      onClick={() => setOpen(false)}
                    >
                      {t(entry.titleKey)}
                    </HashLink>
                  ))}
                </div>
              </div>
            );
          })}
          <a
            className="nav-login nav-login--drawer btn"
            href={links.organizerApplications}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
          >
            {t("nav.login")}
          </a>
        </nav>
        <div className="site-header__end">
          <a
            className="nav-login"
            href={links.organizerApplications}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("nav.login")}
          </a>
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
        </div>
      </div>
    </header>
  );
}
