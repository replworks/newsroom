import type { APIRoute } from "astro";
import icon192 from "../assets/android-chrome-192x192.png";
import icon512 from "../assets/android-chrome-512x512.png";
import maskable512 from "../assets/maskable-512x512.png";

export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL("https://news.repl.net");
  const base = import.meta.env.BASE_URL;
  const manifest = {
    name: "Shipcast Newsroom",
    short_name: "Newsroom",
    description: "Shipcast로 게시된 서비스들의 릴리스 공지",
    id: base,
    start_url: base,
    scope: base,
    display: "standalone",
    background_color: "#4f46e5",
    theme_color: "#6d28d9",
    icons: [
      {
        src: new URL(icon192.src, origin).href,
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: new URL(icon512.src, origin).href,
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: new URL(maskable512.src, origin).href,
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
  return new Response(JSON.stringify(manifest, null, 2) + "\n", {
    headers: { "Content-Type": "application/manifest+json; charset=utf-8" },
  });
};
