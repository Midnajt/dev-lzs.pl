import { useEffect, useId, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { site } from "@/config/site";

const DEPARTMENTS = [
  {
    id: "lzs",
    titleKey: "ui.departments.lzs.title",
    topics: [
      "pages.about",
      "pages.congress",
      "pages.who",
      "pages.statute",
      "pages.authorities",
      "pages.docs",
      "pages.history",
      "pages.privacy",
      "ui.departments.lzs.safeguarding",
      "pages.regions",
      "nav.calendar",
    ],
  },
  {
    id: "mass",
    titleKey: "ui.departments.mass.title",
    topics: [
      "pages.massSport",
      "pages.msit",
      "pages.games",
      "ui.departments.mass.games2026",
      "pages.pkczeka",
      "pages.goldenTower",
    ],
  },
  {
    id: "elite",
    titleKey: "ui.departments.elite.title",
    topics: [
      "pages.eliteSport",
      "pages.youth",
      "pages.wlks",
      "pages.ossm",
      "pages.olympiansPage",
      "pages.plebiscites",
      "pages.bikeRace",
    ],
  },
] as const;

type DepartmentId = (typeof DEPARTMENTS)[number]["id"];

function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

function toolbarTakesEscape() {
  if (document.querySelector(".a11y-toolbar__toggle[aria-expanded='true']")) return true;
  return Boolean(document.querySelector(".a11y-toolbar__social-toggle[aria-expanded='true']"));
}

function Arrow({ direction }: { direction: "left" | "right" }) {
  const path = direction === "right" ? "M3 9h12M11 5l4 4-4 4" : "M15 9H3M7 5 3 9l4 4";
  return (
    <svg className="ui-departments__arrow" width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path d={path} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function UiDepartments() {
  const { t } = useTranslation();
  const baseId = useId();
  const [activeId, setActiveId] = useState<DepartmentId | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);
  const rowRefs = useRef<Partial<Record<DepartmentId, HTMLButtonElement | null>>>({});
  const pendingFocus = useRef<DepartmentId | null>(null);
  const active = DEPARTMENTS.find((dept) => dept.id === activeId);

  useEffect(() => {
    if (activeId) {
      const behavior: ScrollBehavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth";
      rootRef.current?.scrollIntoView({ block: "start", behavior });
      backRef.current?.focus({ preventScroll: true });
      return;
    }
    const id = pendingFocus.current;
    if (!id) return;
    pendingFocus.current = null;
    rowRefs.current[id]?.focus();
  }, [activeId]);

  useEffect(() => {
    if (!activeId) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || toolbarTakesEscape()) return;
      setActiveId(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [activeId]);

  function open(id: DepartmentId) {
    pendingFocus.current = id;
    setActiveId(id);
  }

  return (
    <div className="ui-sample ui-departments" ref={rootRef}>
      <div className="container">
        {active ? (
          <div className="ui-departments__panel" key={active.id}>
            <button ref={backRef} type="button" className="ui-departments__back" onClick={() => setActiveId(null)}>
              <Arrow direction="left" />
              {t("ui.departments.back")}
            </button>
            <p className="ui-departments__from">{t(active.titleKey)}</p>
            <h2>{t("nav.contact")}</h2>
            <p className="ui-departments__phone">
              <a href={telHref(site.phoneNational)}>{site.phoneNationalDisplay}</a>
            </p>
            <p className="ui-departments__lead">
              {t("ui.contact.lead", { name: site.name, hours: site.helplineHours })}
            </p>
            <div className="ui-departments__facts">
              <article>
                <h3>{t("contentPage.address")}</h3>
                <p>
                  {site.street}
                  <br />
                  {site.postalCode} {site.city}
                </p>
              </article>
              <article>
                <h3>{t("ui.contact.officePhone")}</h3>
                <p>
                  <a href={telHref(site.phoneOffice)}>{site.phoneOffice}</a>
                </p>
              </article>
              <article>
                <h3>{t("contentPage.email")}</h3>
                <p>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </p>
              </article>
            </div>
          </div>
        ) : (
          <ul className="ui-departments__list">
            {DEPARTMENTS.map((dept, index) => {
              const titleId = `${baseId}-${dept.id}-title`;
              const cueId = `${baseId}-${dept.id}-cue`;
              const topicsId = `${baseId}-${dept.id}-topics`;
              return (
                <li key={dept.id}>
                  <button
                    type="button"
                    className="ui-departments__row"
                    aria-labelledby={`${titleId} ${cueId}`}
                    aria-describedby={topicsId}
                    ref={(node) => {
                      rowRefs.current[dept.id] = node;
                    }}
                    onClick={() => open(dept.id)}
                  >
                    <span className="ui-departments__index" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span id={titleId} className="ui-departments__title">
                      {t(dept.titleKey)}
                    </span>
                    <span id={topicsId} className="ui-departments__topics">
                      {dept.topics.map((key, topicIndex) => (
                        <span key={key}>
                          {topicIndex > 0 ? <span aria-hidden="true"> · </span> : null}
                          {t(key)}
                        </span>
                      ))}
                    </span>
                    <span id={cueId} className="ui-departments__cue">
                      {t("nav.contact")}
                      <Arrow direction="right" />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
