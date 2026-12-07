import { useTranslation } from "react-i18next";
import { assets } from "@/config/assets";
import { site } from "@/config/site";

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
          {" · "}
          {t("footer.stock")}{" "}
          <a href={site.pixabay} rel="noopener noreferrer" target="_blank">
            {t("footer.pixabay")}
          </a>
        </p>
      </div>
    </footer>
  );
}
