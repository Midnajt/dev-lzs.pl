import DOMPurify from "dompurify";
import { articleHashFromUrl } from "@/lib/news";

const SITE_URL = /^https?:\/\/(?:www\.)?lzs\.pl(?:\/|$)/i;

DOMPurify.addHook("afterSanitizeAttributes", (node) => {
  if (node instanceof HTMLAnchorElement) {
    const href = node.getAttribute("href") ?? "";
    const local = articleHashFromUrl(href);
    if (local) {
      node.setAttribute("href", local);
      node.removeAttribute("target");
      node.removeAttribute("rel");
    } else if (/^https?:\/\//i.test(href) && !SITE_URL.test(href)) {
      node.setAttribute("target", "_blank");
      node.setAttribute("rel", "noopener noreferrer");
    } else {
      node.removeAttribute("target");
    }
  }
  if (node instanceof HTMLImageElement) {
    node.setAttribute("loading", "lazy");
    node.setAttribute("decoding", "async");
    if (!node.hasAttribute("alt")) node.setAttribute("alt", "");
  }
});

export function sanitizeArticleHtml(html: string) {
  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: [
      "p", "br", "strong", "b", "em", "i", "u", "s", "sub", "sup", "mark", "small",
      "h2", "h3", "h4", "h5", "h6", "ul", "ol", "li", "blockquote", "cite", "hr",
      "a", "img", "figure", "figcaption", "table", "thead", "tbody", "tfoot", "tr", "th", "td", "caption",
    ],
    ALLOWED_ATTR: ["href", "src", "alt", "title", "colspan", "rowspan", "scope", "target", "rel"],
    ALLOWED_URI_REGEXP: /^(?:https?:|mailto:|tel:|#)/i,
  });
}
