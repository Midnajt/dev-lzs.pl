import { foldPl } from "@/lib/documents";

export type NewsItem = {
  id: string;
  slug: string;
  title: string;
  date: string;
  excerpt?: string;
  thumb?: string;
  imageAlt?: string;
  categories?: string[];
};

export type NewsIndexFile = {
  source: string;
  importedAt: string;
  since: string;
  articles: NewsItem[];
};

export type NewsArticle = NewsItem & {
  image?: string;
  link?: string;
  body: string;
};

export type NewsMonthFile = {
  month: string;
  articles: NewsArticle[];
};

export type NewsQuery = {
  q: string;
  year: string;
  month: string;
  page: number;
};

export const NEWS_INDEX = "content/news/index.json";

const PAGE_SIZE = 12;

export function newsPageSize() {
  return PAGE_SIZE;
}

export function newsMonthFile(date: string) {
  return `content/news/${date.slice(0, 7)}.json`;
}

export function readNewsQuery(search: string | undefined): NewsQuery {
  const params = new URLSearchParams(search ?? "");
  const page = Number(params.get("page"));
  const year = params.get("year") ?? "";
  const month = params.get("month") ?? "";
  return {
    q: params.get("q") ?? "",
    year: /^\d{4}$/.test(year) ? year : "",
    month: /^(0[1-9]|1[0-2])$/.test(month) ? month : "",
    page: Number.isInteger(page) && page > 1 ? page : 1,
  };
}

export function writeNewsQuery(query: NewsQuery) {
  const params = new URLSearchParams();
  const q = query.q.trim();
  if (q) params.set("q", q);
  if (query.year) params.set("year", query.year);
  if (query.year && query.month) params.set("month", query.month);
  if (query.page > 1) params.set("page", String(query.page));
  return params.toString();
}

export function filterNews(items: NewsItem[], query: NewsQuery) {
  const needle = foldPl(query.q.trim());
  const prefix = query.year ? (query.month ? `${query.year}-${query.month}` : query.year) : "";
  return items.filter((item) => {
    if (prefix && !item.date.startsWith(prefix)) return false;
    if (!needle) return true;
    return foldPl(`${item.title} ${item.excerpt ?? ""}`).includes(needle);
  });
}

const POST_URL = /^https?:\/\/(?:www\.)?lzs\.pl\/(?:index\.php\/)?\d{4}\/\d{2}\/\d{2}\/([^/?#]+)\/?(?:[?#].*)?$/i;

export function articleHashFromUrl(href: string) {
  const match = href.match(POST_URL);
  return match ? `#/aktualnosci/${match[1]}` : null;
}
