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
import { COMPONENTS } from "./catalog.ts";
import { tokenPreviews } from "./style-reference.ts";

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

test("packs the built example pages under _examples/", (context) => {
  const root = folder();
  context.after(() => rmSync(root, { recursive: true, force: true }));
  const docs = join(root, "docs");
  const examples = join(root, "examples");
  mkdirSync(docs);
  mkdirSync(join(examples, "_astro"), { recursive: true });
  mkdirSync(join(examples, "patterns", "text"), { recursive: true });
  writeFileSync(join(docs, "overview.md"), "# Overview\n");
  writeFileSync(join(examples, "_astro", "page.css"), "body{}");
  writeFileSync(join(examples, "patterns", "text", "index.html"), "<p>");

  assert.deepEqual(bundle(docs, join(root, "docs.tar.gz"), examples), [
    "overview.md",
    "_examples/_astro/page.css",
    "_examples/patterns/text/index.html",
  ]);
  assert.throws(
    () => bundle(docs, join(root, "docs.tar.gz"), docs),
    /not the built example pages/,
  );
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

/**
 * Every placeholder of docs/ that names a file of examples/: a sample (`live-example`), a whole page (`live-frame`) or
 * code only (`example-source`), with the page it is on and the file's name without `.astro`.
 */
const examplePlaceholders = () =>
  pages().flatMap(({ page, text }) =>
    [
      ...text.matchAll(
        /<!-- (live-example|live-frame|example-source): (\S+)[^>]*-->/g,
      ),
    ].map(([, kind, name]) => ({ page, kind: kind!, name: name! })),
  );

// Help draws each placeholder from the file it names, so a moved or renamed example must not leave one behind.
test("every example placeholder of docs/ names a file of examples/", () => {
  const placeholders = examplePlaceholders();
  assert.ok(placeholders.length > 0);
  assert.deepEqual(
    placeholders
      .filter(({ name }) => !existsSync(new URL(`${name}.astro`, examples)))
      .map(({ page, name }) => `${page}: ${name}`),
    [],
  );
});

// An example lives at its page's path, `examples/<page path>/<example>.astro`, so its page is where to look for it.
test("every example placeholder names a file under its own page's path", () => {
  assert.deepEqual(
    examplePlaceholders()
      .filter(
        ({ page, name }) => !name.startsWith(`${page.replace(/\.md$/, "")}/`),
      )
      .map(({ page, name }) => `${page}: ${name}`),
    [],
  );
});

// A file no page names is never drawn nor checked, and would drift from the components it shows.
test("every file of examples/ is named by a placeholder", () => {
  const named = new Set(examplePlaceholders().map(({ name }) => name));
  const files = readdirSync(examples, { recursive: true })
    .map(String)
    .filter((file) => file.endsWith(".astro"))
    .map((file) => file.replace(/\.astro$/, ""));
  assert.ok(files.length > 0);
  assert.deepEqual(
    files.filter((file) => !named.has(file)),
    [],
  );
});

// A file is built as a sample or a whole page by the placeholder that names it, so two placeholders must agree.
test("no example file is named by two kinds of placeholder", () => {
  const kinds = new Map<string, Set<string>>();
  for (const { kind, name } of examplePlaceholders())
    kinds.set(name, (kinds.get(name) ?? new Set()).add(kind));
  assert.deepEqual(
    [...kinds].filter(([, found]) => found.size > 1).map(([name]) => name),
    [],
  );
});

// The code under a placeholder is what a reader copies, so it must stay the example that Help draws. A code-only
// example is nothing but its code, so a placeholder must have its block, and the icon grid alone has none: its code
// would be the whole icon set, which the page lists instead.
test("the code under each example placeholder is its example file", () => {
  const codeless = new Set(["foundations/icons/all-icons"]);
  const differ: string[] = [];
  const shown = new Set<string>();
  for (const { page, text } of pages())
    for (const match of text.matchAll(
      /<!-- (?:live-example|live-frame|example-source): (\S+)[^>]*-->\n\n```astro\n([\s\S]*?)\n```\n/g,
    )) {
      shown.add(`${page}: ${match[1]}`);
      const file = new URL(`${match[1]}.astro`, examples);
      if (
        existsSync(file) &&
        shownSource(readFileSync(file, "utf8")) !== match[2].trim()
      )
        differ.push(`${page}: ${match[1]}`);
    }
  assert.deepEqual(differ, []);
  assert.deepEqual(
    examplePlaceholders()
      .map(({ page, name }) => `${page}: ${name}`)
      .filter(
        (placeholder) =>
          !shown.has(placeholder) && !codeless.has(placeholder.split(": ")[1]!),
      ),
    [],
  );
});

// The Components page lists every component, so a new one in the catalog must be on it too.
test("the Components page of the Foundations lists every component of the catalog", () => {
  const listed = readFileSync(
    new URL("foundations/components.md", docs),
    "utf8",
  );
  assert.deepEqual(
    COMPONENTS.filter(
      ({ folder, name }) =>
        !listed.includes(`- [${name}](/forma/components/${folder}/`),
    ).map(({ name }) => name),
    [],
  );
});

// Help draws each token preview from the section of the Styles API Reference it names.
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

// The token preview pages draw each kind from the section's tokens (scripts/example-pages/pages/tokens/), so a
// placeholder must name a kind they draw and a section with something to draw.
test("every live-tokens placeholder names a kind of preview and a section with tokens", () => {
  const kinds = new Set([
    "color",
    "theme",
    "length",
    "radius",
    "border",
    "shadow",
    "duration",
    "ease",
    "opacity",
    "family",
    "weight",
    "letter-spacing",
    "line-height",
    "specimen",
  ]);
  const { sections } = tokenPreviews();
  const wrong: string[] = [];
  for (const { page, text } of pages())
    for (const [, section, preview] of text.matchAll(
      /<!-- live-tokens: ([a-z-]+#[a-z-]+) preview=([a-z-]+) -->/g,
    )) {
      const found = sections[section!];
      const drawn =
        preview === "theme"
          ? found?.themes?.length
          : preview === "specimen"
            ? found?.styles?.length
            : found?.tokens.length;
      if (!kinds.has(preview!) || !drawn)
        wrong.push(`${page}: ${section} preview=${preview}`);
    }
  assert.deepEqual(wrong, []);
});
