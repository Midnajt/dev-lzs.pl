import { useTranslation } from "react-i18next";

export function StubPage({
  titleKey,
  titleVars,
}: {
  titleKey: string;
  titleVars?: Record<string, string>;
}) {
  const { t } = useTranslation();

  return (
    <main id="main" tabIndex={-1} className="page">
      <div className="container">
        <h1>{t(titleKey, titleVars)}</h1>
        <p className="lead">{t("stub.lead")}</p>
      </div>
    </main>
  );
}
