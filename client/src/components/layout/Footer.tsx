import { useTranslation } from "react-i18next";
import { HashLink } from "@/components/layout/HashLink";
import { PartnerStrip } from "@/components/layout/PartnerStrip";
import { assets } from "@/config/assets";
import { pageHashById } from "@/config/pages";
import { site } from "@/config/site";

const ACTIONS = [
  { id: "sport/imprezy-centralne", labelKey: "pages.centralEvents" },
  { id: "zrzeszenia", labelKey: "pages.regions" },
  { id: "do-pobrania", labelKey: "pages.downloads" },
] as const;

export function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p className="site-footer__name">{site.name}</p>
        <p>
          {t("footer.helpline")}{" "}
          <a href={`tel:${site.phoneNational}`}>{site.phoneNationalDisplay}</a>
        </p>
        <p>{t("footer.hours", { hours: site.helplineHours })}</p>
        <div className="site-footer__actions">
          {ACTIONS.map((action) => (
            <HashLink key={action.id} className="btn" to={pageHashById(action.id)}>
              {t(action.labelKey)}
            </HashLink>
          ))}
        </div>
        <PartnerStrip />
        <p className="site-footer__copy">{t("footer.rights", { year, name: site.name })}</p>
      </div>
      <div className="footer-credit">
        <a
          className="footer-credit__logo"
          href={site.addPattern}
          rel="noopener noreferrer"
          target="_blank"
          aria-label={t("footer.addPatternLabel")}
        >
          <img src={assets.addPatternLogo} alt="" width={40} height={40} loading="lazy" decoding="async" />
        </a>
        <p>
          {t("footer.credits")}{" "}
          <a href={site.addPattern} rel="noopener noreferrer" target="_blank">
            {t("footer.addPattern")}
          </a>
        </p>
      </div>
    </footer>
  );
}
