export const DEV_THEME_STORAGE_KEY = "dev-theme";

export const devThemes = ["classic", "glass"] as const;

export type DevTheme = (typeof devThemes)[number];

export function readDevTheme(): DevTheme {
  return document.documentElement.dataset.devTheme === "glass" ? "glass" : "classic";
}

export function applyDevTheme(theme: DevTheme) {
  const root = document.documentElement;
  if (theme === "glass") root.dataset.devTheme = "glass";
  else delete root.dataset.devTheme;

  try {
    localStorage.setItem(DEV_THEME_STORAGE_KEY, theme);
  } catch {
    /* storage unavailable */
  }
}
