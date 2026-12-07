import { useState } from "react";
import { useTranslation } from "react-i18next";
import { applyDevTheme, readDevTheme, type DevTheme } from "@/lib/dev-theme";

const THEMES: { id: DevTheme; labelKey: string }[] = [
  { id: "classic", labelKey: "devTheme.classic" },
  { id: "glass", labelKey: "devTheme.glass" },
];

export function DevThemeBar() {
  const { t } = useTranslation();
  const [theme, setTheme] = useState<DevTheme>(() => readDevTheme());

  function choose(next: DevTheme) {
    applyDevTheme(next);
    setTheme(next);
  }

  return (
    <div className="dev-theme-bar">
      <div className="container dev-theme-bar__inner">
        <p className="dev-theme-bar__label" id="dev-theme-label">
          {t("devTheme.label")}
        </p>
        <div className="dev-theme-bar__actions" role="group" aria-labelledby="dev-theme-label">
          {THEMES.map((item) => (
            <button
              key={item.id}
              type="button"
              className="dev-theme-bar__btn"
              aria-pressed={theme === item.id}
              onClick={() => choose(item.id)}
            >
              {t(item.labelKey)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
