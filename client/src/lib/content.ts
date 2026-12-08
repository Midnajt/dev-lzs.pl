import { publicUrl } from "@/config/assets";

export type Article = {
  id: string;
  slug: string;
  title: string;
  date: string;
  excerpt?: string;
  body?: string;
  image?: string;
  categories?: string[];
};

export type EventAttachment = {
  title: string;
  url: string;
};

export type Event = {
  id: string;
  title: string;
  startDate: string;
  endDate?: string;
  location?: string;
  discipline?: string;
  kind?: "mistrzowska" | "masowa" | "turystyczna" | "inna";
  attachments?: EventAttachment[];
  demo?: boolean;
};

export type Document = {
  id: string;
  title: string;
  url: string;
  category?: string;
  publishedAt?: string;
  year?: number;
  place?: string;
  kind?: string;
  mimeType?: string;
  size?: number;
};

export type PageBlock = {
  type: string;
  [key: string]: unknown;
};

export type Page = {
  id: string;
  slug: string;
  title: string;
  blocks?: PageBlock[];
};

export type Region = {
  id: string;
  slug: string;
  name: string;
  address?: string;
  email?: string;
  phone?: string;
};

export type AlbumImage = {
  src: string;
  alt: string;
};

export type Album = {
  id: string;
  slug: string;
  title: string;
  year: number;
  images: AlbumImage[];
};

export class ContentLoadError extends Error {
  readonly status: number | null;

  constructor(path: string, status: number | null) {
    super(status === null ? `Network error for ${path}` : `HTTP ${status} for ${path}`);
    this.name = "ContentLoadError";
    this.status = status;
  }
}

export async function loadContent<T>(path: string, signal?: AbortSignal): Promise<T> {
  let response: Response;
  try {
    response = await fetch(publicUrl(path), {
      signal,
      headers: { Accept: "application/json" },
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") throw error;
    throw new ContentLoadError(path, null);
  }
  if (!response.ok) throw new ContentLoadError(path, response.status);
  return response.json() as Promise<T>;
}
