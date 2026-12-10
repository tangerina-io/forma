import assert from "node:assert/strict";
import { test } from "node:test";
import { highlight } from "./highlight.ts";

test("highlighted code is lines of tokens, without Shiki's pre and code", async () => {
  const html = await highlight("let scene = Scene::new();\n// Ready", "rust");
  assert.match(html, /^<span class="line">/);
  assert.doesNotMatch(html, /<\/?(pre|code)\b/);
  assert.equal(html.split("\n").length, 2);
});

test("every token carries its light and its dark color", async () => {
  const html = await highlight("let scene = Scene::new();", "rust");
  const tokens = html.match(/<span style="[^"]*">/g) ?? [];
  assert.ok(tokens.length > 1);
  for (const token of tokens) {
    assert.match(token, /--shiki-light:#/);
    assert.match(token, /--shiki-dark:#/);
  }
});

test("light comments take the readable color", async () => {
  const html = await highlight("// Ready", "rust");
  assert.match(html, /--shiki-light:#656d76/i);
  assert.doesNotMatch(html, /#6e7781/i);
});

test("the code's text is escaped, not read as markup", async () => {
  const html = await highlight("<script>", "text");
  assert.doesNotMatch(html, /<script>/);
  assert.match(html, /&#x3C;script>|&lt;script&gt;/);
});
