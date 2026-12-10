import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { gunzipSync } from "node:zlib";
import { bundle } from "./docs-bundle.ts";

const folder = () => mkdtempSync(join(tmpdir(), "forma-docs-bundle-"));

test("packs every file at its path, sorted, and gives the same bytes every time", (context) => {
  const root = folder();
  context.after(() => rmSync(root, { recursive: true, force: true }));
  const docs = join(root, "docs");
  mkdirSync(join(docs, "components", "interactive"), { recursive: true });
  writeFileSync(join(docs, "overview.md"), "# Overview\n");
  writeFileSync(
    join(docs, "components", "interactive", "button.md"),
    "Button\n",
  );
  writeFileSync(join(docs, ".DS_Store"), "hidden");

  const paths = bundle(docs, join(root, "first.tar.gz"));
  bundle(docs, join(root, "second.tar.gz"));
  assert.deepEqual(paths, ["components/interactive/button.md", "overview.md"]);
  assert.deepEqual(
    readFileSync(join(root, "first.tar.gz")),
    readFileSync(join(root, "second.tar.gz")),
  );

  const archive = gunzipSync(readFileSync(join(root, "first.tar.gz")));
  assert.equal(
    archive.subarray(0, 32).toString("utf8").replace(/\0+$/, ""),
    "components/interactive/button.md",
  );
  assert.equal(archive.subarray(257, 263).toString("ascii"), "ustar\0");
  // tar itself reads it, as the Help site's reader does.
  const listed = execFileSync("tar", ["-tzf", join(root, "first.tar.gz")], {
    encoding: "utf8",
  });
  assert.deepEqual(listed.trim().split("\n"), paths);
});

test("refuses a folder with no overview.md", (context) => {
  const root = folder();
  context.after(() => rmSync(root, { recursive: true, force: true }));
  assert.throws(
    () => bundle(root, join(root, "docs.tar.gz")),
    /no overview\.md/,
  );
});

const docs = new URL("../docs/", import.meta.url);
const examples = new URL("../examples/", import.meta.url);

/** Every Markdown page of docs/, as its path inside docs/ and its text. */
const pages = () =>
  readdirSync(docs, { recursive: true })
    .map(String)
    .filter((page) => page.endsWith(".md"))
    .map((page) => ({ page, text: readFileSync(new URL(page, docs), "utf8") }));

/**
 * An example file as a reader's site writes it: the package by its name rather than by relative path, and the sample
 * media from the site's own `src/assets/`.
 */
const shownSource = (raw: string) =>
  raw
    .replace(/(["'])(?:\.\.\/)+src\//g, "$1@tangerina-io/forma/")
    .replace(/(["'])(?:\.\.\/)+preview\//g, "$1../assets/")
    .trim();

// Help will draw each placeholder from the file it names, so a moved or renamed example must not leave one behind.
test("every live-example and live-frame placeholder of docs/ names a file of examples/", () => {
  const missing: string[] = [];
  let placeholders = 0;
  for (const { page, text } of pages())
    for (const match of text.matchAll(
      /<!-- live-(?:example|frame): (\S+)[^>]*-->/g,
    )) {
      placeholders++;
      if (!existsSync(new URL(`${match[1]}.astro`, examples)))
        missing.push(`${page}: ${match[1]}`);
    }
  assert.ok(placeholders > 0);
  assert.deepEqual(missing, []);
});

// The code under a placeholder is what a reader copies, so it must stay the example that Help will draw.
test("the code under each live-example and live-frame placeholder is its example file", () => {
  const differ: string[] = [];
  let blocks = 0;
  for (const { page, text } of pages())
    for (const match of text.matchAll(
      /<!-- live-(?:example|frame): (\S+)[^>]*-->\n\n```astro\n([\s\S]*?)\n```\n/g,
    )) {
      blocks++;
      const file = new URL(`${match[1]}.astro`, examples);
      if (
        existsSync(file) &&
        shownSource(readFileSync(file, "utf8")) !== match[2].trim()
      )
        differ.push(`${page}: ${match[1]}`);
    }
  assert.ok(blocks > 0);
  assert.deepEqual(differ, []);
});

// Help will draw each token preview from the section of the Styles API Reference it names.
test("every live-tokens placeholder of docs/ names a section of the Styles API Reference", () => {
  const missing: string[] = [];
  let placeholders = 0;
  for (const { page, text } of pages())
    for (const match of text.matchAll(
      /<!-- live-tokens: ([a-z-]+)#([a-z-]+) preview=[a-z-]+ -->/g,
    )) {
      placeholders++;
      const reference = new URL(`api-references/styles/${match[1]}.md`, docs);
      if (
        !existsSync(reference) ||
        !readFileSync(reference, "utf8").includes(`{#${match[2]}}`)
      )
        missing.push(`${page}: ${match[1]}#${match[2]}`);
    }
  assert.ok(placeholders > 0);
  assert.deepEqual(missing, []);
});
