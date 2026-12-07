import { useTranslation } from "react-i18next";

export function StubPage({ titleKey }: { titleKey: string }) {
  const { t } = useTranslation();

  return (
    <main id="main" tabIndex={-1} className="page">
      <div className="container">
        <h1>{t(titleKey)}</h1>
        <p className="lead">{t("stub.lead")}</p>
      </div>
    </main>
  );
}
