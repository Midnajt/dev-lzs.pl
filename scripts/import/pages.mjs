/**
 * Imports WordPress pages into ContentPage JSON blocks under content/pages/.
 * Run: npm run import:pages
 */
import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const outDir = path.join(root, "client/public/content/pages");
const api = "https://lzs.pl/wp-json/wp/v2";

/** pageId → preferred WP slug (first of pages.ts wpSlugs). */
const pageMap = [
  ["o-nas", "o-nas"],
  ["o-nas/kim-jestesmy", "kim-jestesmy"],
  ["o-nas/statut", "statut"],
  ["o-nas/wladze", "wladze"],
  ["o-nas/historia", "historia"],
  ["o-nas/dokumentacja", "dokumentacja-kz-lzs"],
  ["o-nas/dzialalnosc-organow", "dzialalnosc-organow-statutowych"],
  ["o-nas/umowy", "wykaz-umow-zawartych-przez-kz-lzs"],
  ["o-nas/zakupy", "zakupy"],
  ["sport/nasza-dzialalnosc", "nasza-dzialalnosc"],
  ["sport/nasza-dzialalnosc-2", "nasza-dzialalnosc-2"],
  ["sport/sport-powszechny", "sport-powszechny"],
  ["sport/sport-wyczynowy", "sport-wyczynowy"],
  ["sport/ossm-lzs", "ossm-lzs"],
  ["sport/wiodace-lks", "wiodace-lks"],
  ["sport/imprezy-centralne", "imprezy-centralne"],
  ["sport/ogolnopolskie-igrzyska-lzs", "ogolnopolskie-igrzyska-lzs"],
  ["sport/pilkarska-kadra-czeka", "pilkarska-kadra-czeka"],
  ["sport/zlota-wieza", "ogolnopolski-masowy-turniej-szachowy-o-zlota-wieze"],
  ["sport/wyscig-kolarski", "wyscig-kolarski-przyjazni-polsko-ukrainskiej"],
  ["sport/wspolzawodnictwo", "wspolzawodnictwo-dzieci-i-mlodziezy"],
  ["sport/uczestnicy-igrzysk", "uczestnicy-igrzysk"],
  ["sport/konkursy-msit", "konkursy-msit"],
  ["sport/plebiscyty-sportowe-lzs", "plebiscyty-sportowe-lzs"],
  ["zrzeszenia", "wojewodzkie-zrzeszenia"],
  ["zrzeszenia/dolnoslaskie", "dolnoslaskie"],
  ["zrzeszenia/kujawsko-pomorskie", "kujawsko-pomorskie"],
  ["zrzeszenia/lubelskie", "lubelskie"],
  ["zrzeszenia/lubuskie", "lubuskie"],
  ["zrzeszenia/lodzkie", "lodzkie"],
  ["zrzeszenia/malopolskie", "malopolskie"],
  ["zrzeszenia/mazowieckie", "mazowieckie"],
  ["zrzeszenia/opolskie", "opolskie"],
  ["zrzeszenia/podkarpackie", "podkarpackie"],
  ["zrzeszenia/podlaskie", "podlaskie"],
  ["zrzeszenia/pomorskie", "pomorskie"],
  ["zrzeszenia/slaskie", "slaskie"],
  ["zrzeszenia/swietokrzyskie", "swietokrzyskie"],
  ["zrzeszenia/warminsko-mazurskie", "warminsko-mazurskie"],
  ["zrzeszenia/wielkopolskie", "wielkopolskie"],
  ["zrzeszenia/zachodniopomorskie", "zachodniopomorskie"],
  ["do-pobrania", "do-pobrania"],
  ["do-pobrania/druki", "druki-i-logotypy-do-pobrania"],
  ["do-pobrania/broszury", "broszury-i-ulotki"],
  ["do-pobrania/banery", "banery"],
  ["do-pobrania/wydawnictwa", "wydawnictwa"],
  ["do-pobrania/ksiazki", "ksiazki"],
  ["do-pobrania/poradniki", "poradniki"],
  ["do-pobrania/wiadomosci-sportowe", "wiadomosci-sportowe"],
  ["do-pobrania/umowy-partnerskie", "umowy-partnerskie"],
  ["do-pobrania/ubezpieczenia", "ubezpieczenia-czlonkow-zrzeszenia-lzs-na-2018-rok"],
  ["polityka-prywatnosci", "polityka-prywatnosci"],
  ["archiwum", "archiwum"],
  ["archiwum/zielone-bractwo", "zielone-bractwo-dla-niepodleglej"],
  ["archiwum/70-lat", "70-lat-plansze-i-wystawy"],
  ["archiwum/75-lat-plansze", "75-lat-plansze-i-wystawy-lzs"],
  [
    "archiwum/75-lat-wasza-historia",
    "75-lat-ludowych-zespolow-sportowych-wasza-historia-nasza-historia",
  ],
  [
    "archiwum/plebiscyt-2018",
    "plebiscyt-na-10-najpopularniejszych-sportowcow-i-5-trenerow-lzs-w-2018-roku",
  ],
  [
    "archiwum/plebiscyt-2019",
    "plebiscyt-na-10-najpopularniejszych-sportowcow-i-5-trenerow-lzs-w-2019-roku",
  ],
  [
    "archiwum/xx-zjazd",
    "xx-krajowy-zjazd-delegatow-zrzeszenia-ludowe-zespoly-sportowe",
  ],
];

/** Structured WZ contacts from DOCS/current-map-site/11-wojewodzkie-zrzeszenia.md */
const regions = {
  dolnoslaskie: {
    name: "Dolnośląskie Zrzeszenie LZS",
    address: "ul. Kolejowa 36/1a, 53-508 Wrocław",
    phone: "71 339 79 15",
    email: "dzlzs@lzs.info.pl",
    president: "Leszek Noworól",
    www: "https://www.lzs.info.pl/",
  },
  "kujawsko-pomorskie": {
    name: "Kujawsko-Pomorskie Zrzeszenie LZS",
    address: "ul. Przy Skarpie 4/23, 87-100 Toruń",
    phone: "603 111 558",
    email: "kpzlzs@op.pl",
    president: "Jerzy Wysocki",
  },
  lubelskie: {
    name: "Lubelskie Zrzeszenie LZS",
    address: "ul. Filaretów 44, 20-609 Lublin",
    phone: "81 528 01 22",
    email: "lzslublin@op.pl",
    president: "Józef Poterucha",
    www: "https://lzs.lublin.pl/",
  },
  lubuskie: {
    name: "Lubuskie Zrzeszenie LZS",
    address: "ul. Wyszyńskiego 38, 66-400 Gorzów Wlkp.",
    phone: "607 981 347",
    email: "jan.gralinski@gmail.com",
    president: "Jan Graliński",
  },
  lodzkie: {
    name: "Łódzkie Zrzeszenie LZS",
    address: "Piotrkowska 230/232, 90-360 Łódź",
    phone: "42 636 01 52",
    email: "biuro@lodzkielzs.pl",
    president: "Marek Mazur",
    www: "https://lodzkielzs.pl/",
  },
  malopolskie: {
    name: "Małopolskie Zrzeszenie LZS",
    address: "ul. Batorego 2/19 II p., 31-135 Kraków",
    phone: "12 633 05 60",
    email: "mzlzs@onet.pl",
    president: "Jacek Doniec",
  },
  mazowieckie: {
    name: "Mazowieckie Zrzeszenie LZS",
    address: "ul. Komorska 54 m 3, 04-161 Warszawa",
    phone: "22 827 27 28",
    email: "pt82@wp.pl",
    president: "Mirosław Adam Orliński",
  },
  opolskie: {
    name: "Opolskie Zrzeszenie LZS",
    address: "ul. Barlickiego 13, 45-083 Opole",
    phone: "77 454 38 67",
    email: "wzlzsopole@op.pl",
    president: "Gerard Halama",
    www: "https://wzlzsopole.pl/",
  },
  podkarpackie: {
    name: "Podkarpackie Zrzeszenie LZS",
    address: "ul. Ks. Józefa Jałowego 23a, 35-010 Rzeszów",
    phone: "17 853 33 57",
    email: "podkarpackie.lzs@poczta.fm",
    president: "Józef Krzywonos",
  },
  podlaskie: {
    name: "Podlaskie Zrzeszenie LZS",
    address: "ul. Lipowa 20/19, 15-427 Białystok",
    phone: "85 653 79 68",
    email: "ela-skalimowska@tlen.pl",
    president: "Jolanta Bernatowicz",
  },
  pomorskie: {
    name: "Pomorskie Zrzeszenie LZS",
    address: "Al. Zwycięstwa 51, 80-207 Gdańsk",
    phone: "519 181 492",
    email: "pomorskielzs@wp.pl",
    president: "Piotr Klecha",
    www: "https://lzs-pomorski.pl/",
  },
  slaskie: {
    name: "Śląskie Zrzeszenie LZS",
    address: "ul. Francuska 32, 40-028 Katowice",
    phone: "32 255 57 77",
    email: "swzlzskatowice@poczta.onet.pl",
    president: "Andrzej Wojtanowicz",
    www: "https://lzs.slask.pl/",
  },
  swietokrzyskie: {
    name: "Świętokrzyskie Zrzeszenie LZS",
    address: "ul. Mickiewicza 5, 25-352 Kielce",
    phone: "41 361 43 07",
    email: "biuro@wzlzs.kielce.pl",
    president: "Jerzy Kula",
    www: "https://wzlzs.kielce.pl/",
  },
  "warminsko-mazurskie": {
    name: "Warmińsko-Mazurskie Zrzeszenie LZS",
    address: "ul. Kołobrzeska 13 pok. 303, 10-444 Olsztyn",
    phone: "89 533 14 89",
    email: "wmz@lzs.olsztyn.pl",
    president: "Janusz Sypiański",
    www: "https://lzs.olsztyn.pl/",
  },
  wielkopolskie: {
    name: "Wielkopolskie Zrzeszenie LZS",
    address: "ul. Starołęcka 36, 61-361 Poznań",
    phone: "61 876 00 20",
    email: "biuro@lzs-wlkp.pl",
    president: "Piotr Jankowski",
    www: "https://lzs-wlkp.pl/",
  },
  zachodniopomorskie: {
    name: "Zachodniopomorskie Zrzeszenie LZS",
    address: "ul. Twardowskiego 12B, 71-113 Szczecin",
    phone: "91 487 37 43",
    email: "zzlzs@wp.pl",
    president: "Jarosław Rzepa",
    www: "https://www.facebook.com/zzlzsszczecin",
  },
};

const slugToPageId = new Map(
  pageMap.flatMap(([pageId, slug]) => {
    const pairs = [[slug, pageId]];
    return pairs;
  }),
);

const entities = {
  nbsp: " ",
  amp: "&",
  quot: '"',
  apos: "'",
  lt: "<",
  gt: ">",
  ndash: "–",
  mdash: "—",
  hellip: "…",
  laquo: "«",
  raquo: "»",
  bdquo: "„",
  rdquo: "”",
  ldquo: "“",
  rsquo: "’",
  lsquo: "‘",
};

function decodeEntities(value) {
  return value
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&([a-z]+);/gi, (match, name) => entities[name.toLowerCase()] ?? match);
}

function toText(html) {
  return decodeEntities(html.replace(/<[^>]+>/g, " "))
    .replace(/\u00a0/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function absolute(url) {
  if (!url) return url;
  if (url.startsWith("//")) return `https:${url}`;
  if (url.startsWith("/")) return `https://lzs.pl${url}`;
  return url.replace(/^http:\/\/(www\.)?lzs\.pl/i, "https://lzs.pl");
}

function cleanBody(html) {
  return html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<(script|style|noscript)\b[\s\S]*?<\/\1>/gi, "")
    .replace(/\[\/?[a-z_][\w-]*(?:\s[^\]]*)?\]/gi, "")
    .replace(/\s(?:srcset|sizes|style|class|id|data-[\w-]+|decoding|fetchpriority|width|height)="[^"]*"/gi, "")
    .replace(/\s(src|href)="([^"]+)"/gi, (_, attr, url) => ` ${attr}="${absolute(url)}"`)
    .replace(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi, "")
    .replace(/<p>(?:\s|&nbsp;|\u00a0|<br\s*\/?>)*<\/p>/gi, "")
    .replace(/<span>([\s\S]*?)<\/span>/gi, "$1")
    .replace(/\n{2,}/g, "\n")
    .trim();
}

function yearFromUrl(url) {
  const match = url.match(/\/(20\d{2})\//);
  return match ? Number(match[1]) : undefined;
}

function extractDocuments(html) {
  const items = [];
  const seen = new Set();
  const re = /<a\b[^>]*href="([^"]+\.(?:pdf|zip|docx?|xlsx?|odt)(?:\?[^"]*)?)"[^>]*>([\s\S]*?)<\/a>/gi;
  let match;
  while ((match = re.exec(html))) {
    const url = absolute(match[1]);
    const title = toText(match[2]) || url.split("/").pop() || url;
    if (seen.has(url)) continue;
    seen.add(url);
    const year = yearFromUrl(url);
    items.push(year ? { title, url, year } : { title, url });
  }
  return items;
}

function stripDocumentAnchors(html) {
  return html.replace(
    /<a\b[^>]*href="[^"]+\.(?:pdf|zip|docx?|xlsx?|odt)(?:\?[^"]*)?"[^>]*>[\s\S]*?<\/a>/gi,
    "",
  );
}

function extractInternalLinks(html) {
  const items = [];
  const seen = new Set();
  const re = /<a\b[^>]*href="(https?:\/\/(?:www\.)?lzs\.pl\/([^"#?]+)\/?)"[^>]*>([\s\S]*?)<\/a>/gi;
  let match;
  while ((match = re.exec(html))) {
    const slug = match[2].replace(/^index\.php\//, "").replace(/\/$/, "");
    if (!slug || slug.includes("/") && !slugToPageId.has(slug.split("/").pop())) {
      // keep trying last segment
    }
    const last = slug.split("/").pop();
    const pageId = slugToPageId.get(slug) ?? slugToPageId.get(last);
    if (!pageId || seen.has(pageId)) continue;
    seen.add(pageId);
    items.push({ label: toText(match[3]) || pageId, href: `#/${pageId}` });
  }
  return items;
}

function leadFromExcerpt(excerptHtml) {
  const text = toText(excerptHtml ?? "")
    .replace(/\s*(\[…\]|\[\.\.\.\]|…|\.{3,})\s*\.?$/u, "")
    .trim();
  if (!text) return undefined;
  if (text.length <= 220) return text;
  const cut = text.slice(0, 220);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

function compact(record) {
  return Object.fromEntries(
    Object.entries(record).filter(
      ([, value]) =>
        value !== undefined && value !== "" && !(Array.isArray(value) && !value.length),
    ),
  );
}

async function getJson(url) {
  const response = await fetch(url, {
    headers: { "User-Agent": "lzs-import/1.0", Accept: "application/json" },
  });
  if (!response.ok) throw new Error(`HTTP ${response.status} for ${url}`);
  return response.json();
}

async function fetchPage(slug) {
  const rows = await getJson(
    `${api}/pages?slug=${encodeURIComponent(slug)}&_fields=id,slug,title,content,excerpt`,
  );
  if (!rows.length) throw new Error(`No WP page for slug ${slug}`);
  return rows[0];
}

function buildBlocks(pageId, html) {
  const blocks = [];
  const regionSlug = pageId.startsWith("zrzeszenia/") ? pageId.slice("zrzeszenia/".length) : null;
  const region = regionSlug ? regions[regionSlug] : null;

  if (region) {
    blocks.push(
      compact({
        type: "region",
        id: pageId,
        slug: regionSlug,
        ...region,
      }),
    );
  }

  const documents = extractDocuments(html);
  let bodyHtml = cleanBody(html);
  if (documents.length) {
    bodyHtml = cleanBody(stripDocumentAnchors(html));
    blocks.push({ type: "documents", items: documents });
  }

  const links = extractInternalLinks(html);
  const isHub = ["o-nas", "zrzeszenia", "do-pobrania", "archiwum", "sport/imprezy-centralne"].includes(
    pageId,
  );
  if (isHub && links.length) {
    blocks.push({ type: "links", items: links });
  }

  if (bodyHtml) {
    blocks.push({ type: "html", html: bodyHtml });
  }

  return blocks;
}

async function clearOutDir() {
  await mkdir(outDir, { recursive: true });
  async function walk(dir) {
    for (const name of await readdir(dir, { withFileTypes: true })) {
      const full = path.join(dir, name.name);
      if (name.isDirectory()) {
        await walk(full);
        await rm(full, { recursive: true, force: true });
      } else if (name.name.endsWith(".json")) {
        await rm(full);
      }
    }
  }
  await walk(outDir);
}

async function main() {
  await clearOutDir();
  let ok = 0;
  for (const [pageId, slug] of pageMap) {
    process.stdout.write(`${pageId}… `);
    try {
      const page = await fetchPage(slug);
      const title = toText(page.title?.rendered ?? "") || pageId;
      const html = page.content?.rendered ?? "";
      const blocks = buildBlocks(pageId, html);
      const record = compact({
        id: pageId,
        slug,
        title,
        lead: leadFromExcerpt(page.excerpt?.rendered),
        blocks,
        importedAt: new Date().toISOString(),
      });
      const filePath = path.join(outDir, `${pageId}.json`);
      await mkdir(path.dirname(filePath), { recursive: true });
      await writeFile(filePath, `${JSON.stringify(record, null, 2)}\n`);
      ok += 1;
      console.log("ok");
    } catch (error) {
      console.log(`FAIL: ${error.message}`);
    }
  }
  console.log(`Done: ${ok}/${pageMap.length} pages`);
  if (ok < pageMap.length * 0.9) process.exit(1);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
