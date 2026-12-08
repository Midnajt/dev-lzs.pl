import { useTranslation } from "react-i18next";
import { HashLink } from "@/components/layout/HashLink";
import { assets } from "@/config/assets";
import { site } from "@/config/site";
import { viewHref } from "@/lib/hash-view";

const HERO_FACTS = [
  {
    id: "founded",
    vars: { year: site.foundedYear, firstClub: site.firstClub },
  },
  {
    id: "regions",
    vars: { count: site.voivodeshipCount },
  },
  {
    id: "members",
    vars: { count: site.membersApproxThousands },
  },
  {
    id: "olympians",
    vars: { count: site.olympiansMin },
  },
] as const;

export function HomePage() {
  const { t } = useTranslation();

  return (
    <main id="main" tabIndex={-1} className="page home-intro">
      <div className="container">
        <img className="home-intro__logo" src={assets.logo} alt="" />
        <p className="home-intro__kicker">{t("home.kicker", { year: site.foundedYear })}</p>
        <h1>{t("home.title", { name: site.name })}</h1>
        <p className="lead">
          {t("home.lead", {
            year: site.foundedYear,
            firstClub: site.firstClub,
            firstClubRegisteredOn: site.firstClubRegisteredOn,
          })}
        </p>
        <ul className="home-facts" aria-label={t("home.factsLabel")}>
          {HERO_FACTS.map((fact) => (
            <li key={fact.id}>
              <p className="home-facts__value">{t(`home.facts.${fact.id}.value`, fact.vars)}</p>
              <p className="home-facts__label">{t(`home.facts.${fact.id}.label`, fact.vars)}</p>
            </li>
          ))}
        </ul>
        <div className="page__actions">
          <HashLink className="btn" to={viewHref({ name: "contact" })}>
            {t("home.cta")}
          </HashLink>
        </div>
      </div>
    </main>
  );
}
