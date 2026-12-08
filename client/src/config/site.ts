export const site = {
  name: "Krajowe Zrzeszenie LZS",
  url: import.meta.env.VITE_SITE_URL || "https://lzs.pl",
  addPattern: "https://addpattern.pl",
  street: "ul. S. Krzyżanowskiego 46a",
  postalCode: "01-220",
  city: "Warszawa",
  phoneOffice: "22 631-99-19",
  nip: "522 00 10 078",
  email: "lzs@lzs.pl",
  edo: "AE:PL-63713-16566-GVRSE-40",
  phoneNational: "+48667099565",
  phoneNationalDisplay: "667 099 565",
  helplineHours: "pon.–pt. 10:00–15:00",
  foundedYear: 1946,
  firstClub: "LZS Czarnowąsy",
  firstClubRegisteredOn: "16 marca",
  voivodeshipCount: 16,
  membersApproxThousands: 200,
  olympiansMin: 350,
  clubsApproxThousands: 6,
  facebook: "https://www.facebook.com/KrajoweZrzeszenieLZS/?fref=ts",
  x: "https://x.com/lzs_pl?s=20",
  instagram: "https://www.instagram.com/ludowe_zespoly_sportowe/",
  tiktok: "https://www.tiktok.com/@lzs_pl",
  programKlub: "https://rzadowyprogramklub.pl/",
  /** Kopia listy wpisów WordPressa; po wdrożeniu SPA stare adresy lzs.pl przekierowują do aplikacji. */
  newsArchive: "https://web.archive.org/web/2026/https://lzs.pl/aktualnosci/",
} as const;

/** Pełne lata od roku założenia. W 2026 zwraca 80. */
export function yearsActive(year = new Date().getFullYear()) {
  return year - site.foundedYear;
}

/** Pasek partnerów. Adresy z HTML https://lzs.pl/ (8.12.2026), bez zgadywania. */
export const partners = [
  { id: "sportGov", href: "https://www.gov.pl/web/sport", labelKey: "partners.sportGov" },
  {
    id: "osrodek",
    href: "https://www.facebook.com/profile.php?id=61586562795208",
    labelKey: "partners.osrodek",
  },
  { id: "pzk", href: "http://www.pzkaj.pl/", labelKey: "partners.pzk" },
  { id: "pzla", href: "http://www.pzla.pl/", labelKey: "partners.pzla" },
  { id: "pzz", href: "http://www.zapasy.org.pl/", labelKey: "partners.pzz" },
  { id: "v4sport", href: "http://v4sport.eu/", labelKey: "partners.v4sport" },
  { id: "pzn", href: "http://www.pzn.pl/", labelKey: "partners.pzn" },
  { id: "pzkol", href: "http://www.pzkol.pl/", labelKey: "partners.pzkol" },
  { id: "pzpc", href: "http://www.pzpc.pl/", labelKey: "partners.pzpc" },
  { id: "pzts", href: "https://www.pzts.pl/", labelKey: "partners.pzts" },
  { id: "zos", href: "http://www.archery.pl/", labelKey: "partners.zos" },
  { id: "zmw", href: "http://www.zmw.pl/", labelKey: "partners.zmw" },
  { id: "keeza", href: "https://sklep.keeza.pl/", labelKey: "partners.keeza" },
  { id: "pzl", href: "http://www.archery.pl/", labelKey: "partners.pzl" },
  { id: "dsj", href: "https://www.dsj.de/", labelKey: "partners.dsj" },
  { id: "pnwm", href: "https://pnwm.org/", labelKey: "partners.pnwm" },
  { id: "witosa", href: "https://instytutwitosa.com/", labelKey: "partners.witosa" },
  { id: "krus", href: "https://www.gov.pl/web/krus", labelKey: "partners.krus" },
  { id: "programKlub", href: site.programKlub, labelKey: "partners.programKlub" },
] as const;
