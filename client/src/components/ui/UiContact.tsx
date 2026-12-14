import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { pages } from "@/config/pages";
import { site } from "@/config/site";
import { loadContent, type Page, type RegionBlock } from "@/lib/content";

const REGION_IDS = pages
  .filter((entry) => entry.group === "regions" && entry.id !== "zrzeszenia")
  .map((entry) => entry.id);

type RegionLine = {
  id: string;
  name: string;
  phone: string;
};

function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

function regionLine(page: Page): RegionLine | undefined {
  const block = page.blocks?.find((item): item is RegionBlock => item.type === "region");
  if (!block?.phone) return undefined;
  return { id: block.id, name: block.name, phone: block.phone };
}

export function UiContact() {
  const { t } = useTranslation();
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [regions, setRegions] = useState<RegionLine[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    Promise.all(
      REGION_IDS.map((id) => loadContent<Page>(`content/pages/${id}.json`, controller.signal)),
    )
      .then((loaded) => {
        if (!active) return;
        setRegions(loaded.flatMap((page) => {
          const line = regionLine(page);
          return line ? [line] : [];
        }));
        setStatus("ready");
      })
      .catch((error: unknown) => {
        if (!active) return;
        if (error instanceof DOMException && error.name === "AbortError") return;
        setStatus("error");
      });
    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  return (
    <div className="ui-sample ui-contact">
      <div className="container">
        <p className="ui-contact__eyebrow">{t("ui.contact.eyebrow")}</p>
        <h2 id="ui-contact-title" className="ui-contact__phone">
          <a href={telHref(site.phoneNational)}>{site.phoneNationalDisplay}</a>
        </h2>
        <p className="ui-contact__lead">
          {t("ui.contact.lead", { name: site.name, hours: site.helplineHours })}
        </p>
        <div className="ui-contact__pair">
          <article className="ui-contact__card">
            <h3>{site.name}</h3>
            <p>
              {site.street}
              <br />
              {site.postalCode} {site.city}
            </p>
          </article>
          <article className="ui-contact__card">
            <h3>{t("ui.contact.officePhone")}</h3>
            <p>
              <a href={telHref(site.phoneOffice)}>{site.phoneOffice}</a>
            </p>
            <h3>{t("contentPage.email")}</h3>
            <p>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          </article>
        </div>
        <div className="ui-contact__regions">
          <h3 className="ui-contact__regions-title">{t("ui.contact.regionsTitle")}</h3>
          {status === "loading" ? <p className="ui-contact__status">{t("ui.contact.loading")}</p> : null}
          {status === "error" ? <p className="ui-contact__status">{t("ui.contact.error")}</p> : null}
          {status === "ready" ? (
            <ul className="ui-contact__list">
              {regions.map((line) => (
                <li key={line.id}>
                  <span>{line.name}</span>
                  <a href={telHref(line.phone)}>{line.phone}</a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </div>
  );
}
