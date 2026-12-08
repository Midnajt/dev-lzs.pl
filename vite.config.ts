import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv, type Plugin } from "vite";
import { imagetools } from "vite-imagetools";
import { indexableHashes, renderHtaccess } from "./client/src/config/pages.ts";

const rootDir = path.dirname(fileURLToPath(import.meta.url));

function newsArticleHashes(): string[] {
  const indexPath = path.resolve(rootDir, "client/public/content/news/index.json");
  try {
    const raw = JSON.parse(fs.readFileSync(indexPath, "utf8")) as {
      articles?: Array<{ slug?: string }>;
    };
    return (raw.articles ?? [])
      .map((article) => article.slug?.trim())
      .filter((slug): slug is string => Boolean(slug))
      .map((slug) => `#/aktualnosci/${slug}`);
  } catch {
    return [];
  }
}

function seoFilesPlugin(siteUrl: string): Plugin {
  const origin = siteUrl.replace(/\/$/, "");
  return {
    name: "seo-files",
    generateBundle() {
      const urls = [...indexableHashes(), ...newsArticleHashes()].map((hash) =>
        hash ? `${origin}/${hash}` : `${origin}/`,
      );
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join("\n")}
</urlset>
`;
      const robots = `User-agent: *
Allow: /

Sitemap: ${origin}/sitemap.xml
`;
      this.emitFile({ type: "asset", fileName: "sitemap.xml", source: sitemap });
      this.emitFile({ type: "asset", fileName: "robots.txt", source: robots });
      this.emitFile({ type: "asset", fileName: ".htaccess", source: renderHtaccess() });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, rootDir, "");
  const siteUrl = env.VITE_SITE_URL || "https://lzs.pl";

  return {
    root: path.resolve(rootDir, "client"),
    base: env.VITE_BASE || "/",
    plugins: [react(), tailwindcss(), imagetools(), seoFilesPlugin(siteUrl)],
    resolve: {
      alias: {
        "@": path.resolve(rootDir, "client/src"),
      },
    },
    build: {
      outDir: path.resolve(rootDir, "dist"),
      emptyOutDir: true,
      assetsInlineLimit: 0,
    },
    envDir: rootDir,
  };
});
