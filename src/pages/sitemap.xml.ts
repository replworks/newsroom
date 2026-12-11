import type { APIRoute } from "astro";
import {
  detailPath,
  listPath,
  pageCount,
  servicesOf,
  slugOf,
} from "../lib/announcements.ts";
import { loadAnnouncements, toAnnouncement } from "../lib/content.ts";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export const GET: APIRoute = async ({ site }) => {
  const origin = site ?? new URL("https://news.repl.net");
  const base = import.meta.env.BASE_URL;
  const all = (await loadAnnouncements()).map(toAnnouncement);

  const urls: { loc: string; lastmod?: string }[] = [
    { loc: new URL(listPath(base, undefined, 1), origin).href },
  ];
  for (let page = 2; page <= pageCount(all.length); page += 1) {
    urls.push({ loc: new URL(listPath(base, undefined, page), origin).href });
  }
  for (const service of servicesOf(all)) {
    const serviceItems = all.filter((item) => slugOf(item) === service.slug);
    for (let page = 1; page <= pageCount(serviceItems.length); page += 1) {
      urls.push({
        loc: new URL(listPath(base, service.slug, page), origin).href,
      });
    }
  }
  for (const item of all) {
    urls.push({
      loc: new URL(detailPath(base, item), origin).href,
      lastmod: item.date.slice(0, 10),
    });
  }

  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls
      .map(
        (url) =>
          `  <url><loc>${escapeXml(url.loc)}</loc>` +
          (url.lastmod ? `<lastmod>${url.lastmod}</lastmod>` : "") +
          "</url>",
      )
      .join("\n") +
    "\n</urlset>\n";
  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
