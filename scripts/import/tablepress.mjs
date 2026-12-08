/**
 * Reads the production TablePress pages and writes JSON the SPA can swap on FTP.
 * Run: npm run import:documents
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const outDir = path.join(root, "client/public/content");

const sources = [
  {
    url: "https://lzs.pl/komunikaty-i-wyniki/",
    file: "komunikaty.json",
    minRows: 400,
  },
  {
    url: "https://lzs.pl/regulamin-imprez/",
    file: "regulaminy.json",
    minRows: 350,
  },
];

function decodeHtml(value) {
  return value
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCharCode(parseInt(code, 16)))
    .replace(/\s+/g, " ")
    .trim();
}

function fold(value) {
  return value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/ł/g, "l");
}

function kindFromTitle(title) {
  const text = fold(title);
  if (text.startsWith("wyniki")) return "wyniki";
  if (text.startsWith("komunikat koncowy")) return "komunikat-koncowy";
  if (text.startsWith("komunikat organizacyjny")) return "komunikat-organizacyjny";
  if (text.startsWith("regulamin")) return "regulamin";
  if (text.startsWith("wykaz")) return "wykaz";
  return "inny";
}

function pad(value) {
  return String(value).padStart(2, "0");
}

function isoDate(day, month, year) {
  const d = Number(day);
  const m = Number(month);
  const y = Number(year);
  if (y < 1990 || y > 2100 || m < 1 || m > 12 || d < 1 || d > 31) return null;
  return `${y}-${pad(m)}-${pad(d)}`;
}

function findDate(title) {
  const range = [...title.matchAll(/(\d{1,2})\s*[–\-—]\s*(\d{1,2})\.(\d{1,2})\.(\d{4})/g)].at(-1);
  if (range) {
    const publishedAt = isoDate(range[1], range[3], range[4]);
    return publishedAt ? { publishedAt, index: range.index ?? 0, year: Number(range[4]) } : null;
  }
  const single = [...title.matchAll(/(\d{1,2})\.(\d{1,2})\.(\d{4})/g)].at(-1);
  if (!single) return null;
  const publishedAt = isoDate(single[1], single[2], single[3]);
  return publishedAt ? { publishedAt, index: single.index ?? 0, year: Number(single[3]) } : null;
}

function placeBefore(title, index) {
  const before = title.slice(0, index).replace(/[\s,–—-]+$/u, "");
  const parts = before.split(/\s+[–—-]\s+/u);
  if (parts.length < 2) return undefined;
  const place = parts.at(-1)?.trim();
  if (!place || place.length > 48 || /\d/.test(place)) return undefined;
  return place;
}

function yearFromUrl(url) {
  const match = url.match(/\/uploads\/(\d{4})\//);
  return match ? Number(match[1]) : undefined;
}

function absoluteUrl(raw) {
  const href = decodeHtml(raw).trim();
  if (href.startsWith("https://") || href.startsWith("http://")) return href;
  if (href.startsWith("/")) return `https://lzs.pl${href}`;
  return null;
}

function idFromUrl(url, seen) {
  const name = decodeURIComponent(new URL(url).pathname.split("/").pop() || "dokument");
  const base = fold(name.replace(/\.[a-z0-9]+$/i, ""))
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80) || "dokument";
  let id = base;
  let n = 2;
  while (seen.has(id)) {
    id = `${base}-${n}`;
    n += 1;
  }
  seen.add(id);
  return id;
}

function contentSlice(html) {
  const start = html.indexOf('class="container main-content"');
  const from = start === -1 ? 0 : start;
  const end = html.indexOf("pojo-a11y-toolbar", from);
  return html.slice(from, end === -1 ? undefined : end);
}

function parseRows(html) {
  const slice = contentSlice(html);
  const documents = [];
  const seen = new Set();
  const rowRe = /<tr\b[^>]*>([\s\S]*?)<\/tr>/gi;
  for (const row of slice.matchAll(rowRe)) {
    const hrefMatch = row[1].match(/href="([^"]+)"/i);
    const url = hrefMatch ? absoluteUrl(hrefMatch[1]) : null;
    if (!url) continue;
    const cells = [...row[1].matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/gi)];
    const title = decodeHtml(cells[0]?.[1] ?? "");
    if (!title) continue;
    const found = findDate(title);
    const year = found?.year ?? yearFromUrl(url);
    const titleYear = title.match(/\b(19|20)\d{2}\b/g)?.at(-1);
    documents.push({
      id: idFromUrl(url, seen),
      title,
      url,
      year: year ?? (titleYear ? Number(titleYear) : undefined),
      publishedAt: found?.publishedAt,
      place: found ? placeBefore(title, found.index) : undefined,
      kind: kindFromTitle(title),
    });
  }
  return documents.map((doc) =>
    Object.fromEntries(Object.entries(doc).filter(([, value]) => value !== undefined)),
  );
}

async function load(url) {
  const response = await fetch(url, {
    headers: { "User-Agent": "lzs-import/1.0", Accept: "text/html" },
  });
  if (!response.ok) throw new Error(`HTTP ${response.status} for ${url}`);
  return response.text();
}

await mkdir(outDir, { recursive: true });
const importedAt = new Date().toISOString().slice(0, 10);

for (const source of sources) {
  const html = await load(source.url);
  const documents = parseRows(html);
  if (documents.length < source.minRows) {
    throw new Error(`${source.file}: expected at least ${source.minRows} rows, got ${documents.length}`);
  }
  const dated = documents.filter((doc) => doc.publishedAt).length;
  const kinds = documents.reduce((bag, doc) => {
    bag[doc.kind] = (bag[doc.kind] ?? 0) + 1;
    return bag;
  }, {});
  const file = {
    source: source.url,
    importedAt,
    documents,
  };
  await writeFile(path.join(outDir, source.file), `${JSON.stringify(file, null, 2)}\n`, "utf8");
  console.log(`${source.file}: ${documents.length} rows, ${dated} with a date, kinds ${JSON.stringify(kinds)}`);
}
