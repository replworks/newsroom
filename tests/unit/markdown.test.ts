import assert from "node:assert/strict";
import { test } from "node:test";
import { renderMarkdown } from "../../src/lib/markdown.ts";

test("renders headings, lists, bold, code, and links", () => {
  const html = renderMarkdown(
    "# Title\n\nHello **world** and `code`.\n\n- one\n- two\n\nSee [docs](https://example.com/x).",
  );
  assert.match(html, /<h1>Title<\/h1>/);
  assert.match(html, /<strong>world<\/strong>/);
  assert.match(html, /<code>code<\/code>/);
  assert.match(html, /<li>one<\/li><li>two<\/li>/);
  assert.match(html, /<a href="https:\/\/example\.com\/x">docs<\/a>/);
});

test("escapes raw HTML in the source", () => {
  const html = renderMarkdown("Watch out <script>alert(1)</script> now.");
  assert.doesNotMatch(html, /<script>/);
  assert.match(html, /&lt;script&gt;/);
});
