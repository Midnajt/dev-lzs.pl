// Source images live in client/assets/ and are imported with ?url.
// Files in client/public/ use publicUrl so GitHub Pages keeps the repo base path.
// Register every file in client/assets/ASSETS.md.
import addPatternLogoUrl from "../../assets/addpattern-logo.png?url";
import programKlubUrl from "../../assets/program-klub.png?url";
import logoUrl from "../../assets/logo-lzs.png?url";
import athleticsUrl from "../../assets/legacy/slider/spala-2021-lekka.jpg?url";
import wrestlingUrl from "../../assets/legacy/slider/spala-2021-zapasy.jpg?url";
import weightliftingUrl from "../../assets/legacy/slider/spala-2021-ciezary.jpg?url";
import beachUrl from "../../assets/legacy/slider/spala-2021-siatkowka.jpg?url";
import otherSportsUrl from "../../assets/legacy/slider/spala-2021-inne.jpg?url";
import dsjUrl from "../../assets/legacy/partners/dsj.png?url";
import witosaUrl from "../../assets/legacy/partners/instytut-witosa.png?url";
import keezaUrl from "../../assets/legacy/partners/keeza-dolne.jpg?url";
import krusUrl from "../../assets/legacy/partners/krus.jpg?url";
import osrodekUrl from "../../assets/legacy/partners/osrodek-lzs.png?url";
import pnwmUrl from "../../assets/legacy/partners/pnwm.png?url";
import pzkUrl from "../../assets/legacy/partners/pzk.png?url";
import pzkolUrl from "../../assets/legacy/partners/pzkol.png?url";
import pzlUrl from "../../assets/legacy/partners/pzl.png?url";
import pzlaUrl from "../../assets/legacy/partners/pzla.png?url";
import pznUrl from "../../assets/legacy/partners/pzn.png?url";
import pzpcUrl from "../../assets/legacy/partners/pzpc.png?url";
import pztsUrl from "../../assets/legacy/partners/pzts.jpg?url";
import pzzUrl from "../../assets/legacy/partners/pzz.png?url";
import sportGovUrl from "../../assets/legacy/partners/sport-gov.png?url";
import v4sportUrl from "../../assets/legacy/partners/v4sport.png?url";
import zmwUrl from "../../assets/legacy/partners/zmw.png?url";
import zosUrl from "../../assets/legacy/partners/zos.jpg?url";
import { partners } from "./site";

export function publicUrl(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
}

export const assets = {
  logo: logoUrl,
  spala: athleticsUrl,
  addPatternLogo: addPatternLogoUrl,
  programKlub: programKlubUrl,
} as const;

export const heroSlides = [
  { id: "athletics", src: athleticsUrl },
  { id: "wrestling", src: wrestlingUrl },
  { id: "weightlifting", src: weightliftingUrl },
  { id: "beach", src: beachUrl },
  { id: "other", src: otherSportsUrl },
] as const;

export const partnerLogos = {
  sportGov: sportGovUrl,
  osrodek: osrodekUrl,
  pzk: pzkUrl,
  pzla: pzlaUrl,
  pzz: pzzUrl,
  v4sport: v4sportUrl,
  pzn: pznUrl,
  pzkol: pzkolUrl,
  pzpc: pzpcUrl,
  pzts: pztsUrl,
  zos: zosUrl,
  zmw: zmwUrl,
  keeza: keezaUrl,
  pzl: pzlUrl,
  dsj: dsjUrl,
  pnwm: pnwmUrl,
  witosa: witosaUrl,
  krus: krusUrl,
  programKlub: programKlubUrl,
} satisfies Record<(typeof partners)[number]["id"], string>;
