import { useTranslation } from "react-i18next";
import { HashLink } from "@/components/layout/HashLink";
import { viewHref } from "@/lib/hash-view";

export function NotFoundPage() {
  const { t } = useTranslation();

  return (
    <main id="main" tabIndex={-1} className="page">
      <div className="container">
        <h1>{t("notFound.title")}</h1>
        <p className="lead">{t("notFound.lead")}</p>
        <div className="page__actions">
          <HashLink className="btn" to={viewHref({ name: "home" })}>
            {t("notFound.backHome")}
          </HashLink>
        </div>
      </div>
    </main>
  );
}
