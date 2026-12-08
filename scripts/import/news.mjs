/**
 * Imports WordPress posts from 2025 onward into JSON the SPA can swap on FTP.
 * Writes content/news/index.json (list) and content/news/YYYY-MM.json (full bodies).
 * Run: npm run import:news
 */
import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const outDir = path.join(root, "client/public/content/news");
const api = "https://lzs.pl/wp-json/wp/v2";
const after = "2025-01-01T00:00:00";
const minPosts = 400;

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

function excerptOf(post) {
  const text = toText(post.excerpt?.rendered ?? "")
    .replace(/\s*(\[…\]|\[\.\.\.\]|…|\.{3,})\s*\.?$/u, "")
    .trim();
  if (text.length <= 240) return text ? `${text}…` : "";
  const cut = text.slice(0, 240);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

function absolute(url) {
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
    .replace(/<p>(?:\s|&nbsp;|\u00a0|<br\s*\/?>)*<\/p>/gi, "")
    .replace(/<span>([\s\S]*?)<\/span>/gi, "$1")
    .replace(/\n{2,}/g, "\n")
    .trim();
}

function pickImage(post) {
  const media = post._embedded?.["wp:featuredmedia"]?.[0];
  if (!media?.source_url) return {};
  const sizes = media.media_details?.sizes ?? {};
  const card = sizes.medium_large ?? sizes.large ?? sizes.medium;
  const full = sizes.large ?? sizes.full;
  return {
    image: absolute(full?.source_url ?? media.source_url),
    thumb: absolute(card?.source_url ?? media.source_url),
    imageAlt: toText(media.alt_text ?? "") || undefined,
  };
}

function compact(record) {
  return Object.fromEntries(
    Object.entries(record).filter(([, value]) => value !== undefined && value !== "" && !(Array.isArray(value) && !value.length)),
  );
}

async function getJson(url) {
  const response = await fetch(url, {
    headers: { "User-Agent": "lzs-import/1.0", Accept: "application/json" },
  });
  if (!response.ok) throw new Error(`HTTP ${response.status} for ${url}`);
  return { data: await response.json(), pages: Number(response.headers.get("x-wp-totalpages") ?? 1) };
}

const { data: categoryList } = await getJson(`${api}/categories?per_page=100&_fields=id,name,slug`);
const categories = new Map(categoryList.map((category) => [category.id, toText(category.name)]));

const posts = [];
let page = 1;
let pages = 1;
do {
  const result = await getJson(
    `${api}/posts?after=${after}&per_page=100&page=${page}&orderby=date&order=desc&_embed=wp:featuredmedia`,
  );
  posts.push(...result.data);
  pages = result.pages;
  console.log(`page ${page}/${pages}: ${result.data.length} posts`);
  page += 1;
} while (page <= pages);

if (posts.length < minPosts) {
  throw new Error(`expected at least ${minPosts} posts, got ${posts.length}`);
}

const index = [];
const byMonth = new Map();
for (const post of posts) {
  const date = post.date.slice(0, 10);
  const month = date.slice(0, 7);
  const { image, thumb, imageAlt } = pickImage(post);
  const base = compact({
    id: String(post.id),
    slug: decodeURIComponent(post.slug),
    title: toText(post.title?.rendered ?? ""),
    date,
    excerpt: excerptOf(post),
    thumb,
    imageAlt,
    categories: (post.categories ?? []).map((id) => categories.get(id)).filter(Boolean),
  });
  index.push(base);
  if (!byMonth.has(month)) byMonth.set(month, []);
  byMonth.get(month).push(
    compact({ ...base, image, link: post.link, body: cleanBody(post.content?.rendered ?? "") }),
  );
}

await mkdir(outDir, { recursive: true });
for (const file of await readdir(outDir)) {
  if (file.endsWith(".json")) await rm(path.join(outDir, file));
}

const importedAt = new Date().toISOString().slice(0, 10);
await writeFile(
  path.join(outDir, "index.json"),
  `${JSON.stringify({ source: `${api}/posts`, importedAt, since: after.slice(0, 10), articles: index })}\n`,
  "utf8",
);
for (const [month, articles] of byMonth) {
  await writeFile(path.join(outDir, `${month}.json`), `${JSON.stringify({ month, articles })}\n`, "utf8");
}

const withImage = index.filter((item) => item.thumb).length;
console.log(`index.json: ${index.length} posts, ${withImage} with an image, ${byMonth.size} month files`);
