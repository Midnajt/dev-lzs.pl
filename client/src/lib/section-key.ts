import type { HashView } from "@/lib/hash-view";

/** Top-level section. Sibling pages such as `#/o-nas/statut` share one key. */
export function sectionKeyOf(view: Pick<HashView, "name" | "pageId">) {
  if (view.name === "page") return view.pageId?.split("/")[0] || "page";
  if (view.name === "article") return "aktualnosci";
  if (view.name === "galleries") return "galerie";
  return view.name;
}
