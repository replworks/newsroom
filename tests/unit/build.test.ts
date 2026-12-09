import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

// A newsroom file outside the allow-list fails the build, so the deploy step
// never runs and the previously published site remains (C12 failure boundary).
test("a newsroom file containing release_url fails astro build", () => {
  const root = mkdtempSync(join(tmpdir(), "newsroom-build-"));
  try {
    mkdirSync(join(root, "public", "svc"), { recursive: true });
    writeFileSync(
      join(root, "public", "svc", "v1.0.0.json"),
      JSON.stringify({
        service: "Svc",
        slug: "svc",
        version: "v1.0.0",
        title: "t",
        summary: "s",
        body: "b",
        date: "2026-01-01T00:00:00Z",
        release_url: "https://example.invalid/release",
      }) + "\n",
    );
    const result = spawnSync("pnpm", ["exec", "astro", "build"], {
      env: {
        ...process.env,
        NEWSROOM_PUBLIC_DIR: join(root, "public"),
        NEWSROOM_OUT_DIR: join(root, "dist"),
      },
      encoding: "utf8",
    });
    assert.notEqual(result.status, 0);
    assert.match(result.stdout + result.stderr, /release_url/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
