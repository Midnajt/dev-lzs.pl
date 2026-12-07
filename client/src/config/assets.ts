// Source images live in client/assets/ and are imported with ?url.
// Files in client/public/ use publicUrl so GitHub Pages keeps the repo base path.
// Register every file in client/assets/ASSETS.md.
import addPatternLogoUrl from "../../assets/addpattern-logo.png?url";
import logoUrl from "../../assets/logo-lzs.png?url";

export function publicUrl(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
}

export const assets = {
  logo: logoUrl,
  addPatternLogo: addPatternLogoUrl,
} as const;
