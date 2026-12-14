import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { findPage } from "@/config/pages";
import { site } from "@/config/site";
import { hashPath, type HashView, type ViewName } from "@/lib/hash-view";
import { usePageMeta } from "@/lib/page-meta";

const META: Partial<Record<ViewName, { title: string; desc: string }>> = {
  home: { title: "meta.homeTitle", desc: "meta.homeDesc" },
  news: { title: "meta.newsTitle", desc: "meta.newsDesc" },
  announcements: { title: "meta.announcementsTitle", desc: "meta.announcementsDesc" },
  regulations: { title: "meta.regulationsTitle", desc: "meta.regulationsDesc" },
  calendar: { title: "meta.calendarTitle", desc: "meta.calendarDesc" },
  galleries: { title: "meta.galleriesTitle", desc: "meta.galleriesDesc" },
  contact: { title: "meta.contactTitle", desc: "meta.contactDesc" },
  ui: { title: "meta.uiTitle", desc: "meta.uiDesc" },
  notFound: { title: "meta.notFoundTitle", desc: "meta.notFoundDesc" },
};

function setMeta(name: string, content: string, attr: "name" | "property" = "name") {
  let el = document.head.querySelector(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function defaultOgImage() {
  const origin = site.url.replace(/\/$/, "");
  return `${origin}/assets/images/og-image.jpg`;
}

export function DocumentMeta({ view }: { view: HashView }) {
  const { t } = useTranslation();
  const pageMeta = usePageMeta();
  const vars = {
    name: site.name,
    year: site.foundedYear,
    regions: site.voivodeshipCount,
    members: site.membersApproxThousands,
    olympians: site.olympiansMin,
  };
  const ogFallback = defaultOgImage();
  const entry = view.pageId ? findPage(view.pageId) : undefined;

  let title: string;
  let description: string;
  let noindex = view.name === "notFound" || Boolean(entry && !entry.indexable);
  let image = ogFallback;

  if (view.name === "article") {
    const loaded = pageMeta?.key === `article:${view.slug}` ? pageMeta : null;
    title = loaded?.title ?? t("meta.articleTitle", vars);
    description = loaded?.description ?? t("meta.articleDesc", vars);
    image = loaded?.image || ogFallback;
    noindex = loaded ? Boolean(loaded.noindex) : false;
  } else if (pageMeta?.key === `page:${view.pageId}`) {
    title = pageMeta.title;
    description = pageMeta.description;
    image = pageMeta.image || ogFallback;
    noindex = pageMeta.noindex ?? noindex;
  } else if (view.name === "page" || (view.name === "galleries" && view.pageId?.includes("/"))) {
    const heading = t(entry?.titleKey ?? "notFound.title");
    title = t("meta.pageTitle", { ...vars, title: heading });
    description =
      view.name === "galleries"
        ? t("meta.galleriesYearDesc", { year: view.slug ?? "", name: site.name })
        : t("meta.pageDesc", { title: heading });
  } else {
    const keys = META[view.name] ?? META.notFound!;
    title = t(keys.title, vars);
    description = t(keys.desc, vars);
  }

  const url = `${site.url.replace(/\/$/, "")}${hashPath(view)}`;

  useEffect(() => {
    document.title = title;
    setMeta("description", description);
    setMeta("og:title", title, "property");
    setMeta("og:description", description, "property");
    setMeta("og:url", url, "property");
    setMeta("og:image", image, "property");
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);
    setMeta("twitter:image", image);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (noindex) {
      canonical?.remove();
      setMeta("robots", "noindex,follow");
    } else {
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.setAttribute("rel", "canonical");
        document.head.appendChild(canonical);
      }
      canonical.setAttribute("href", url);
      document.head.querySelector('meta[name="robots"]')?.remove();
    }
  }, [title, description, url, noindex, image]);

  return null;
}
