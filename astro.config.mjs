// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://news.repl.net",
  base: "/",
  trailingSlash: "always",
  outDir: process.env.NEWSROOM_OUT_DIR ?? "./dist",
  // Newsroom files (feed.json, {slug}/{version}.json) are served unchanged
  // from the public dir; fixture builds point it at tests/fixtures/newsroom.
  publicDir: process.env.NEWSROOM_PUBLIC_DIR ?? "./public",
});
