import type { APIRoute } from "astro";

export const GET: APIRoute = ({ site }) => {
  const origin = (site ?? new URL("https://news.repl.net")).href.replace(
    /\/$/,
    "",
  );
  const base = import.meta.env.BASE_URL;
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${origin}${base}sitemap.xml\n`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
