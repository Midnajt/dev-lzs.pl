import { useTranslation } from "react-i18next";
import { HashLink } from "@/components/layout/HashLink";
import { assets } from "@/config/assets";
import { site } from "@/config/site";
import { viewHref } from "@/lib/hash-view";

export function HomePage() {
  const { t } = useTranslation();

  return (
    <main id="main" tabIndex={-1} className="page home-intro">
      <div className="container">
        <img className="home-intro__logo" src={assets.logo} alt="" />
        <h1>{t("home.title", { name: site.name })}</h1>
        <p className="lead">{t("home.lead")}</p>
        <div className="page__actions">
          <HashLink className="btn" to={viewHref({ name: "contact" })}>
            {t("home.cta")}
          </HashLink>
        </div>
      </div>
    </main>
  );
}
