export const documentKinds = [
  "wyniki",
  "komunikat-koncowy",
  "komunikat-organizacyjny",
  "regulamin",
  "wykaz",
  "inny",
] as const;

export type DocumentKind = (typeof documentKinds)[number];

export type DocumentRecord = {
  id: string;
  title: string;
  url: string;
  year?: number;
  publishedAt?: string;
  place?: string;
  kind?: string;
};

export type DocumentFile = {
  source: string;
  importedAt: string;
  documents: DocumentRecord[];
};

export type DocumentQuery = {
  q: string;
  year: string;
  kind: string;
  page: number;
};

const PAGE_SIZE = 20;

export function documentPageSize() {
  return PAGE_SIZE;
}

export function foldPl(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/ł/g, "l");
}

export function readDocumentQuery(search: string | undefined): DocumentQuery {
  const params = new URLSearchParams(search ?? "");
  const page = Number(params.get("page"));
  const kind = params.get("kind") ?? "";
  return {
    q: params.get("q") ?? "",
    year: params.get("year") ?? "",
    kind: documentKinds.includes(kind as DocumentKind) ? kind : "",
    page: Number.isInteger(page) && page > 1 ? page : 1,
  };
}

export function writeDocumentQuery(query: DocumentQuery) {
  const params = new URLSearchParams();
  const q = query.q.trim();
  if (q) params.set("q", q);
  if (query.year) params.set("year", query.year);
  if (query.kind) params.set("kind", query.kind);
  if (query.page > 1) params.set("page", String(query.page));
  return params.toString();
}

export function formatIsoDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  if (!year || !month || !day) return iso;
  return new Intl.DateTimeFormat("pl-PL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(year, month - 1, day));
}

export function filterDocuments(documents: DocumentRecord[], query: DocumentQuery) {
  const needle = foldPl(query.q.trim());
  const year = query.year ? Number(query.year) : null;
  return documents.filter((doc) => {
    if (year && doc.year !== year) return false;
    if (query.kind && doc.kind !== query.kind) return false;
    if (!needle) return true;
    const haystack = foldPl(`${doc.title} ${doc.place ?? ""} ${doc.year ?? ""}`);
    return haystack.includes(needle);
  });
}
