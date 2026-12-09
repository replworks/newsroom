import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Newsroom files: `{slug}/{version}.json` in the public dir (written by
// Shipcast C11), plus feed.json files served unchanged. The glob only
// matches announcement files (versions start with `v`), never feeds.
// NEWSROOM_PUBLIC_DIR points fixture builds at tests/fixtures/newsroom.
const base = process.env.NEWSROOM_PUBLIC_DIR ?? "./public";

// Unquoted YAML timestamps parse as Date; keep every date as its ISO 8601 text.
const isoDateTime = z
  .union([z.string(), z.date()])
  .transform((value) =>
    typeof value === "string"
      ? value
      : value.toISOString().replace(/\.\d{3}Z$/, "Z"),
  );
const isoDate = z
  .union([z.string(), z.date()])
  .transform((value) =>
    typeof value === "string"
      ? value.slice(0, 10)
      : value.toISOString().slice(0, 10),
  );

const announcements = defineCollection({
  loader: glob({
    pattern: "*/v*.json",
    base,
    // Keep dots in versions (`v1.2.3`); the default id generator removes them.
    generateId: ({ entry }) => entry.replace(/\.json$/, ""),
  }),
  // Strict: any field outside the announcement allow-list (e.g. `release_url`)
  // fails the build, so a failed build never replaces the published site.
  schema: z
    .object({
      service: z.string(),
      slug: z.string(),
      version: z.string(),
      title: z.string(),
      summary: z.string(),
      body: z.string(),
      date: isoDateTime,
      corrected: isoDate.optional(),
      sns: z
        .object({ x: z.string(), linkedin: z.string() })
        .strict()
        .optional(),
      url: z.string().optional(),
    })
    .strict(),
});

export const collections = { announcements };
