export type PageGroup =
  | "core"
  | "galleries"
  | "about"
  | "sport"
  | "regions"
  | "downloads"
  | "legal"
  | "archive";

export type CoreView =
  | "home"
  | "news"
  | "announcements"
  | "regulations"
  | "calendar"
  | "galleries"
  | "contact"
  | "ui";

export type PageEntry = {
  /** Path after `#/`. Empty string is the home page. */
  id: string;
  titleKey: string;
  group: PageGroup;
  inMenu: boolean;
  indexable: boolean;
  /** WordPress paths without a leading slash. `index.php/…` is added by the redirect builder. */
  wpSlugs: readonly string[];
  core?: CoreView;
};

const MENU_GROUPS = new Set<PageGroup>(["about", "sport", "regions", "downloads"]);

function page(
  id: string,
  titleKey: string,
  group: PageGroup,
  wpSlugs: readonly string[],
  extra?: Partial<Pick<PageEntry, "core" | "inMenu" | "indexable">>,
): PageEntry {
  return {
    id,
    titleKey,
    group,
    wpSlugs,
    inMenu: extra?.inMenu ?? MENU_GROUPS.has(group),
    indexable: extra?.indexable ?? true,
    core: extra?.core,
  };
}

const galleryYears = Array.from({ length: 11 }, (_, index) => {
  const year = 2016 + index;
  return page(`galerie/${year}`, `pages.g${year}`, "galleries", [`galerie-${year}`], {
    core: "galleries",
    inMenu: false,
  });
});

const regions = [
  ["dolnoslaskie", "pages.dolnoslaskie"],
  ["kujawsko-pomorskie", "pages.kujawskoPomorskie"],
  ["lubelskie", "pages.lubelskie"],
  ["lubuskie", "pages.lubuskie"],
  ["lodzkie", "pages.lodzkie"],
  ["malopolskie", "pages.malopolskie"],
  ["mazowieckie", "pages.mazowieckie"],
  ["opolskie", "pages.opolskie"],
  ["podkarpackie", "pages.podkarpackie"],
  ["podlaskie", "pages.podlaskie"],
  ["pomorskie", "pages.pomorskie"],
  ["slaskie", "pages.slaskie"],
  ["swietokrzyskie", "pages.swietokrzyskie"],
  ["warminsko-mazurskie", "pages.warminskoMazurskie"],
  ["wielkopolskie", "pages.wielkopolskie"],
  ["zachodniopomorskie", "pages.zachodniopomorskie"],
] as const;

export const menuGroups = [
  { id: "about", labelKey: "nav.about" },
  { id: "sport", labelKey: "nav.sport" },
  { id: "regions", labelKey: "nav.regions" },
  { id: "downloads", labelKey: "nav.downloads" },
] as const;

export type MenuGroupId = (typeof menuGroups)[number]["id"];

/** Routable pages. Three empty WordPress pages are redirects only — see `homeRedirects`. */
export const pages: readonly PageEntry[] = [
  page("", "nav.home", "core", ["strona-glowna"], { core: "home", inMenu: false }),
  page("aktualnosci", "nav.news", "core", ["aktualnosci"], { core: "news", inMenu: false }),
  page("komunikaty", "nav.announcements", "core", ["komunikaty-i-wyniki", "komunikaty"], {
    core: "announcements",
    inMenu: false,
  }),
  page("regulaminy", "nav.regulations", "core", ["regulamin-imprez", "regulaminy"], {
    core: "regulations",
    inMenu: false,
  }),
  page("kalendarz", "nav.calendar", "core", ["kalendarz"], { core: "calendar", inMenu: false }),
  page("galerie", "nav.galleries", "galleries", ["galerie"], { core: "galleries", inMenu: false }),
  page("kontakt", "nav.contact", "core", ["kontakt"], { core: "contact", inMenu: false }),
  page("ui", "ui.title", "core", [], { core: "ui", inMenu: false, indexable: false }),
  ...galleryYears,
  page("o-nas", "pages.about", "about", ["o-nas"]),
  page("o-nas/kim-jestesmy", "pages.who", "about", ["kim-jestesmy"]),
  page("o-nas/statut", "pages.statute", "about", ["statut"]),
  page("o-nas/wladze", "pages.authorities", "about", ["wladze"]),
  page("o-nas/historia", "pages.history", "about", ["historia"]),
  page("o-nas/dokumentacja", "pages.docs", "about", ["dokumentacja-kz-lzs"]),
  page("o-nas/dzialalnosc-organow", "pages.organs", "about", ["dzialalnosc-organow-statutowych"]),
  page("o-nas/umowy", "pages.contracts", "about", ["wykaz-umow-zawartych-przez-kz-lzs"]),
  page("o-nas/zakupy", "pages.purchases", "about", ["zakupy"]),
  page("sport/nasza-dzialalnosc", "pages.activity", "sport", ["nasza-dzialalnosc"]),
  page("sport/nasza-dzialalnosc-2", "pages.activityShort", "sport", ["nasza-dzialalnosc-2"]),
  page("sport/sport-powszechny", "pages.massSport", "sport", ["sport-powszechny"]),
  page("sport/sport-wyczynowy", "pages.eliteSport", "sport", ["sport-wyczynowy"]),
  page("sport/ossm-lzs", "pages.ossm", "sport", ["ossm-lzs"]),
  page("sport/wiodace-lks", "pages.wlks", "sport", ["wiodace-lks"]),
  page("sport/imprezy-centralne", "pages.centralEvents", "sport", ["imprezy-centralne"]),
  page("sport/ogolnopolskie-igrzyska-lzs", "pages.games", "sport", ["ogolnopolskie-igrzyska-lzs"]),
  page("sport/pilkarska-kadra-czeka", "pages.pkczeka", "sport", ["pilkarska-kadra-czeka"]),
  page("sport/zlota-wieza", "pages.goldenTower", "sport", ["ogolnopolski-masowy-turniej-szachowy-o-zlota-wieze"]),
  page("sport/wyscig-kolarski", "pages.bikeRace", "sport", ["wyscig-kolarski-przyjazni-polsko-ukrainskiej"]),
  page("sport/wspolzawodnictwo", "pages.youth", "sport", ["wspolzawodnictwo-dzieci-i-mlodziezy"]),
  page("sport/uczestnicy-igrzysk", "pages.olympiansPage", "sport", ["uczestnicy-igrzysk"]),
  page("sport/konkursy-msit", "pages.msit", "sport", ["konkursy-msit"]),
  page("sport/plebiscyty-sportowe-lzs", "pages.plebiscites", "sport", ["plebiscyty-sportowe-lzs"]),
  page("zrzeszenia", "pages.regions", "regions", ["wojewodzkie-zrzeszenia"]),
  ...regions.map(([slug, titleKey]) => page(`zrzeszenia/${slug}`, titleKey, "regions", [slug])),
  page("do-pobrania", "pages.downloads", "downloads", ["do-pobrania"]),
  page("do-pobrania/druki", "pages.forms", "downloads", ["druki-i-logotypy-do-pobrania"]),
  page("do-pobrania/broszury", "pages.brochures", "downloads", ["broszury-i-ulotki"]),
  page("do-pobrania/banery", "pages.banners", "downloads", ["banery"]),
  page("do-pobrania/wydawnictwa", "pages.publications", "downloads", ["wydawnictwa"]),
  page("do-pobrania/ksiazki", "pages.books", "downloads", ["ksiazki"]),
  page("do-pobrania/poradniki", "pages.guides", "downloads", ["poradniki"]),
  page("do-pobrania/wiadomosci-sportowe", "pages.magazine", "downloads", ["wiadomosci-sportowe"]),
  page("do-pobrania/umowy-partnerskie", "pages.partnerships", "downloads", ["umowy-partnerskie"]),
  page("do-pobrania/ubezpieczenia", "pages.insurance", "downloads", [
    "ubezpieczenia-czlonkow-zrzeszenia-lzs-na-2018-rok",
  ]),
  page("polityka-prywatnosci", "pages.privacy", "legal", ["polityka-prywatnosci"], { inMenu: false }),
  page("archiwum", "pages.archive", "archive", ["archiwum"], { inMenu: false }),
  page("archiwum/zielone-bractwo", "pages.green", "archive", ["zielone-bractwo-dla-niepodleglej"], {
    inMenu: false,
  }),
  page("archiwum/70-lat", "pages.years70", "archive", ["70-lat-plansze-i-wystawy"], { inMenu: false }),
  page("archiwum/75-lat-plansze", "pages.years75boards", "archive", ["75-lat-plansze-i-wystawy-lzs"], {
    inMenu: false,
  }),
  page(
    "archiwum/75-lat-wasza-historia",
    "pages.years75story",
    "archive",
    [
      "75-lat-ludowych-zespolow-sportowych-wasza-historia-nasza-historia",
      "strona-glowna/75-lat-ludowych-zespolow-sportowych-wasza-historia-nasza-historia",
    ],
    { inMenu: false },
  ),
  page(
    "archiwum/plebiscyt-2018",
    "pages.pleb2018",
    "archive",
    ["plebiscyt-na-10-najpopularniejszych-sportowcow-i-5-trenerow-lzs-w-2018-roku"],
    { inMenu: false },
  ),
  page(
    "archiwum/plebiscyt-2019",
    "pages.pleb2019",
    "archive",
    ["plebiscyt-na-10-najpopularniejszych-sportowcow-i-5-trenerow-lzs-w-2019-roku"],
    { inMenu: false },
  ),
  page(
    "archiwum/xx-zjazd",
    "pages.congress",
    "archive",
    ["xx-krajowy-zjazd-delegatow-zrzeszenia-ludowe-zespoly-sportowe"],
    { inMenu: false },
  ),
];

/** Empty WordPress pages: one hop to the home hash, no SPA view. */
export const homeRedirects = [
  "test-glownej",
  "strona-w-przygotowaniu",
  "http-www-igrzyskalzs2022-pl",
] as const;

const pageById = new Map(pages.map((entry) => [entry.id, entry]));

export function findPage(id: string): PageEntry | undefined {
  return pageById.get(id);
}

export function pageHash(entry: PageEntry): string {
  return entry.id ? `#/${entry.id}` : "#";
}

export function pageHashById(id: string): string {
  const entry = findPage(id);
  if (!entry) throw new Error(`Unknown page id: ${id}`);
  return pageHash(entry);
}

export function pagesInGroup(group: MenuGroupId): PageEntry[] {
  return pages.filter((entry) => entry.group === group && entry.inMenu);
}

export function indexableHashes(): string[] {
  return pages.filter((entry) => entry.indexable).map((entry) => (entry.id ? `#/${entry.id}` : ""));
}

function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function redirectRule(from: string, hash: string) {
  const target = hash === "#" ? "/#" : `/${hash}`;
  const pattern = escapeRegex(from);
  return [
    `RewriteRule ^${pattern}/?$ ${target} [R=301,L,NE]`,
    `RewriteRule ^index\\.php/${pattern}/?$ ${target} [R=301,L,NE]`,
  ];
}

export function renderHtaccess(): string {
  const rules: string[] = [];
  for (const entry of pages) {
    const hash = pageHash(entry);
    for (const slug of entry.wpSlugs) rules.push(...redirectRule(slug, hash));
  }
  for (const slug of homeRedirects) rules.push(...redirectRule(slug, "#"));
  rules.push("RewriteRule ^([0-9]{4})/([0-9]{2})/([0-9]{2})/([^/]+)/?$ /#/aktualnosci/$4 [R=301,L,NE]");
  rules.push(
    "RewriteRule ^index\\.php/([0-9]{4})/([0-9]{2})/([0-9]{2})/([^/]+)/?$ /#/aktualnosci/$4 [R=301,L,NE]",
  );

  return `# lzs.pl — SPA hash
# Wygenerowane z client/src/config/pages.ts. Nie edytuj reguł ręcznie.
# Wymaga Apache + mod_rewrite. Katalog public_html.
# GitHub Pages nie czyta tego pliku. Na FTP VITE_BASE=/.

Options -Indexes
DirectoryIndex index.html
ErrorDocument 404 /index.html

RewriteEngine On

# Wymuś HTTPS (wyjątek dla walidacji certyfikatu Let's Encrypt)
RewriteCond %{HTTPS} !=on
RewriteCond %{REQUEST_URI} !^/\\.well-known/
RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

RewriteRule ^index\\.html$ / [R=301,L]

# Stare adresy WordPressa — jeden skok na hash SPA
${rules.join("\n")}

# Istniejące pliki (assety, sitemap, wp-content/uploads, pliki weryfikacyjne) serwuj wprost
RewriteCond %{REQUEST_FILENAME} -f [OR]
RewriteCond %{REQUEST_FILENAME} -d
RewriteRule ^ - [L]

# Nieznana ścieżka → widok 404 w SPA
RewriteRule ^ /#/404 [R=302,L,NE]
`;
}
