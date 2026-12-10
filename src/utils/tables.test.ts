import assert from "node:assert/strict";
import { test } from "node:test";
import { frameTables } from "./tables.ts";

const table =
  "<table><thead><tr><th>Name</th><th>Kind &amp; use</th></tr></thead><tbody><tr><td><code>max_count</code></td><td>A <em>count</em></td></tr><tr><td><code>Scene::stepOnce</code></td><td></td></tr></tbody></table>";

test("a table is framed as a focusable region that stacks", () => {
  const framed = frameTables(`<p>Before</p>${table}<p>After</p>`);
  assert.match(
    framed,
    /^<p>Before<\/p><div class="table-frame rich-text_table stack" role="region" aria-label="Table" tabindex="0"><table>/,
  );
  assert.match(framed, /<\/table><\/div><p>After<\/p>$/);
});

test("each cell is labelled by its column's heading, as text", () => {
  const framed = frameTables(table);
  assert.match(framed, /<td data-label="Name"><code>/);
  assert.match(framed, /<td data-label="Kind &amp; use">A <em>/);
  assert.equal(framed.match(/data-label="Name"/g)?.length, 2);
});

test("code names break after _, before :: and between camelCase words", () => {
  const framed = frameTables(table);
  assert.match(framed, /<code>max_<wbr>count<\/code>/);
  assert.match(framed, /<code>Scene<wbr>::step<wbr>Once<\/code>/);
});

test("without stack, and with another label", () => {
  const framed = frameTables(table, { stack: false, label: "Values" });
  assert.match(
    framed,
    /^<div class="table-frame rich-text_table" role="region" aria-label="Values" tabindex="0">/,
  );
});

test("HTML with no table is unchanged", () => {
  assert.equal(frameTables("<p>No table</p>"), "<p>No table</p>");
});
