/** Mirror of :root in client/src/index.css. Change both together. */
export const theme = {
  colors: {
    accent: "#417212",
    accentDark: "#2e5410",
    accentSoft: "#26a82d",
    page: "#ffffff",
    header: "#ffffff",
    text: "#444444",
    textMuted: "#676767",
    nav: "#555555",
    footer: "#000000",
    white: "#ffffff",
    black: "#000000",
    facebook: "#1877f2",
    facebookDark: "#0d65d9",
    surface: "#f4f6f1",
    border: "rgba(65, 114, 18, 0.18)",
  },
  fonts: {
    display: '"Segoe UI", system-ui, sans-serif',
    body: '"Segoe UI", system-ui, sans-serif',
  },
} as const;

/** Mirror of `html[data-dev-theme="glass"]` in client/src/index.css. Change both together. */
export const glassTheme = {
  page: "#061208",
  header: "rgba(8, 24, 12, 0.55)",
  text: "#f4f7f0",
  textMuted: "rgba(244, 247, 240, 0.76)",
  nav: "rgba(244, 247, 240, 0.92)",
  footer: "rgba(6, 18, 10, 0.5)",
  border: "rgba(255, 255, 255, 0.2)",
  surface: "rgba(8, 24, 12, 0.42)",
  glow: "rgba(110, 220, 90, 0.45)",
  link: "#d4f5a8",
  highlight: "rgba(255, 255, 255, 0.16)",
  shadow: "rgba(0, 0, 0, 0.38)",
  shadowSoft: "rgba(0, 0, 0, 0.35)",
} as const;
