import type { Album } from "@/lib/content";

export const GALLERIES_INDEX = "content/galerie/index.json";

export type GalleryIndexAlbum = {
  id: string;
  slug: string;
  title: string;
  year: number;
  cover?: string;
  count: number;
};

export type GalleryIndexFile = {
  importedAt: string;
  years: number[];
  albums: GalleryIndexAlbum[];
};

export type GalleryYearFile = {
  year: number;
  importedAt: string;
  albums: Album[];
};

export function galleriesYearPath(year: number) {
  return `content/galerie/${year}.json`;
}

export function readGalleryAlbumSlug(search?: string) {
  if (!search) return undefined;
  const value = new URLSearchParams(search).get("album")?.trim();
  return value || undefined;
}

export function writeGalleryAlbumSearch(album?: string) {
  if (!album) return undefined;
  return new URLSearchParams({ album }).toString();
}

export function parseGalleryYear(slug?: string) {
  if (!slug || !/^\d{4}$/.test(slug)) return undefined;
  const year = Number(slug);
  if (year < 2016 || year > 2100) return undefined;
  return year;
}
