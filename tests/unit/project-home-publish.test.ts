import { test } from "node:test";
import assert from "node:assert/strict";
import { announcementFiles } from "../../scripts/publish-to-project-home.mjs";

test("finds announcement files by slug and version", () => {
  const files = announcementFiles();
  assert.ok(
    files.some(
      (f: { slug: string; version: string }) =>
        f.slug === "manual-press" && f.version === "v0.6.0",
    ),
  );
});
