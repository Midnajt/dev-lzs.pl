import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { findPage } from "@/config/pages";
import { site } from "@/config/site";
import { hashPath, type HashView, type ViewName } from "@/lib/hash-view";

const META: Partial<Record<ViewName, { title: string; desc: string }>> = {
  home: { title: "meta.homeTitle", desc: "meta.homeDesc" },
  news: { title: "meta.newsTitle", desc: "meta.newsDesc" },
  announcements: { title: "meta.announcementsTitle", desc: "meta.announcementsDesc" },
  regulations: { title: "meta.regulationsTitle", desc: "meta.regulationsDesc" },
  calendar: { title: "meta.calendarTitle", desc: "meta.calendarDesc" },
  galleries: { title: "meta.galleriesTitle", desc: "meta.galleriesDesc" },
  contact: { title: "meta.contactTitle", desc: "meta.contactDesc" },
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

export function DocumentMeta({ view }: { view: HashView }) {
  const { t } = useTranslation();
  const vars = {
    name: site.name,
    year: site.foundedYear,
    regions: site.voivodeshipCount,
    members: site.membersApproxThousands,
    olympians: site.olympiansMin,
  };

  let title: string;
  let description: string;
  let noindex = false;

  if (view.name === "article") {
    title = t("meta.articleTitle", vars);
    description = t("meta.articleDesc", vars);
    noindex = true;
  } else if (view.name === "page" || view.pageId?.includes("/")) {
    const entry = view.pageId ? findPage(view.pageId) : undefined;
    const heading = t(entry?.titleKey ?? "notFound.title");
    title = t("meta.pageTitle", { ...vars, title: heading });
    description = t("meta.pageDesc", { title: heading });
  } else {
    const keys = META[view.name] ?? META.notFound!;
    title = t(keys.title, vars);
    description = t(keys.desc, vars);
    noindex = view.name === "notFound";
  }

  const url = `${site.url.replace(/\/$/, "")}${hashPath(view)}`;

  useEffect(() => {
    document.title = title;
    setMeta("description", description);
    setMeta("og:title", title, "property");
    setMeta("og:description", description, "property");
    setMeta("og:url", url, "property");
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);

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
  }, [title, description, url, noindex]);

  return null;
}
