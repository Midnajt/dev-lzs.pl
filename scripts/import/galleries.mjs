/**
 * Scrapes Photo Gallery year pages and GalleryBox AJAX into JSON the SPA can swap on FTP.
 * Writes content/galerie/index.json and content/galerie/YYYY.json.
 * Run: npm run import:galleries
 */
import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const outDir = path.join(root, "client/public/content/galerie");
const years = Array.from({ length: 11 }, (_, index) => 2016 + index);
const minAlbumsByYear = { 2026: 18 };
const uploadsBase = "https://lzs.pl/wp-content/uploads/photo-gallery";
const ajax = "https://lzs.pl/wp-admin/admin-ajax.php";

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
};

function decodeEntities(value) {
  return value
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&([a-z]+);/gi, (match, name) => entities[name.toLowerCase()] ?? match);
}

function slugify(value) {
  return decodeEntities(value)
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/ł/g, "l")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function absolutePhoto(relative) {
  const clean = relative.replace(/^\//, "").split("?")[0];
  return `${uploadsBase}/${clean}`;
}

async function getText(url) {
  const response = await fetch(url, {
    headers: { "User-Agent": "lzs-import/1.0", Accept: "text/html,*/*" },
  });
  if (!response.ok) throw new Error(`HTTP ${response.status} for ${url}`);
  return response.text();
}

function parseAlbums(html, year) {
  const albums = [];
  const containerRe =
    /id="bwg_container1_(\d+)"[\s\S]*?data-gallery-id="(\d+)"[\s\S]*?data-shortcode-id="(\d+)"[\s\S]*?class="bwg_gal_title_\1">([^<]+)<[\s\S]*?data-image-id="(\d+)"[\s\S]*?src="(https:\/\/lzs\.pl\/wp-content\/uploads\/photo-gallery\/[^"]+)"/g;
  let match;
  while ((match = containerRe.exec(html))) {
    const [, view, galleryId, shortcodeId, titleRaw, imageId, coverSrc] = match;
    const title = decodeEntities(titleRaw).replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();
    albums.push({
      view: Number(view),
      galleryId,
      shortcodeId,
      imageId,
      title,
      year,
      cover: coverSrc.split("?")[0],
    });
  }
  return albums;
}

function extractGalleryData(html) {
  const match = html.match(/var\s+\w+\s*=\s*(\{[\s\S]*?"data"\s*:\s*\[[\s\S]*?\}\s*);/);
  if (!match) throw new Error("GalleryBox payload missing data array");
  return JSON.parse(match[1]);
}

async function fetchAlbumImages(album) {
  const params = new URLSearchParams({
    action: "GalleryBox",
    current_view: String(album.view),
    gallery_id: album.galleryId,
    tag: "0",
    theme_id: "1",
    shortcode_id: album.shortcodeId,
    sort_by: "order",
    order_by: "asc",
    image_id: album.imageId,
    current_url: `/galerie-${album.year}/`,
  });
  const html = await getText(`${ajax}?${params}`);
  const payload = extractGalleryData(html);
  const images = (payload.data ?? []).map((item) => ({
    src: absolutePhoto(item.pure_image_url || item.image_url),
    alt: decodeEntities(item.alt || "").replace(/\s+/g, " ").trim() || album.title,
  }));
  if (!images.length) throw new Error(`No images for gallery ${album.galleryId}`);
  return images;
}

function uniqueSlug(base, used) {
  let slug = base || "album";
  let n = 2;
  while (used.has(slug)) {
    slug = `${base}-${n}`;
    n += 1;
  }
  used.add(slug);
  return slug;
}

async function importYear(year) {
  const html = await getText(`https://lzs.pl/galerie-${year}/`);
  const rawAlbums = parseAlbums(html, year);
  const min = minAlbumsByYear[year] ?? 1;
  if (rawAlbums.length < min) {
    throw new Error(`Year ${year}: expected at least ${min} albums, got ${rawAlbums.length}`);
  }

  const usedSlugs = new Set();
  const seenGalleries = new Set();
  const albums = [];
  for (const raw of rawAlbums) {
    if (seenGalleries.has(raw.galleryId)) {
      console.log(`  ${year} gallery ${raw.galleryId}… skip duplicate`);
      continue;
    }
    seenGalleries.add(raw.galleryId);
    process.stdout.write(`  ${year} gallery ${raw.galleryId}… `);
    const images = await fetchAlbumImages(raw);
    const slug = uniqueSlug(slugify(raw.title), usedSlugs);
    albums.push({
      id: `${year}-${raw.galleryId}`,
      slug,
      title: raw.title,
      year,
      images,
    });
    console.log(`${images.length} images`);
  }

  return albums;
}

async function main() {
  await mkdir(outDir, { recursive: true });
  for (const name of await readdir(outDir)) {
    if (name.endsWith(".json")) await rm(path.join(outDir, name));
  }

  const indexAlbums = [];
  for (const year of years) {
    console.log(`Importing ${year}…`);
    const albums = await importYear(year);
    await writeFile(
      path.join(outDir, `${year}.json`),
      `${JSON.stringify({ year, importedAt: new Date().toISOString(), albums }, null, 2)}\n`,
    );
    for (const album of albums) {
      indexAlbums.push({
        id: album.id,
        slug: album.slug,
        title: album.title,
        year: album.year,
        cover: album.images[0]?.src,
        count: album.images.length,
      });
    }
  }

  indexAlbums.sort((a, b) => b.year - a.year || a.title.localeCompare(b.title, "pl"));
  await writeFile(
    path.join(outDir, "index.json"),
    `${JSON.stringify(
      {
        importedAt: new Date().toISOString(),
        years,
        albums: indexAlbums,
      },
      null,
      2,
    )}\n`,
  );
  console.log(`Done: ${indexAlbums.length} albums across ${years.length} years`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
