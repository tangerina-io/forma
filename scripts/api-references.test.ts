import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { referencePages } from "./api-references.ts";
import {
  COMPONENTS,
  componentReferenceHref,
  componentSlug,
} from "./catalog.ts";

const pages = await referencePages();
const pageAt = (path: string) => {
  const found = pages.find((entry) => entry.path === path);
  assert.ok(found, `no page ${path}`);
  return found.markdown;
};

test("writes an overview and a page per folder of components and per style page", () => {
  const paths = pages.map((entry) => entry.path);
  assert.ok(paths.includes("components/overview.md"));
  assert.ok(paths.includes("components/interactive.md"));
  assert.ok(paths.includes("styles/overview.md"));
  assert.ok(paths.includes("styles/utilities.md"));
});

test("gives every page the front matter the Help site reads", () => {
  for (const { path, markdown } of pages)
    assert.match(
      markdown,
      /^---\ntitle: ".+"\ndescription: ".+"\norder: \d+\n(?:source: ".+"\n)?---\n/,
      path,
    );
});

test("writes a component's entry with its id, import, properties and file", () => {
  const interactive = pageAt("components/interactive.md");
  assert.match(interactive, /^## Button \{#button\}$/m);
  assert.match(
    interactive,
    /^import Button from "@tangerina-io\/forma\/components\/interactive\/Button\.astro";$/m,
  );
  assert.match(
    interactive,
    /^\*\*Component\*\* · `src\/components\/interactive\/Button\.astro`$/m,
  );
  assert.match(interactive, /^interface Props \{$/m);
  assert.match(interactive, /^  variant\?:/m);
  assert.match(
    interactive,
    /^- `variant` \(`"main"`, `"link"`, .* or `"delete"`\): .* Default `"main"`\.$/m,
  );
  assert.match(
    interactive,
    /^\*\*See also\*\* \[Guide: Button\]\(\/forma\/components\/interactive\/button\/\) · \[Styles: Underlined link\]\(\/forma\/api-references\/styles\/links\/#underlined-link\)$/m,
  );
  assert.match(
    interactive,
    /^Any other attribute of `<button>` or `<a>` passes on/m,
  );
});

test("links a component named on a style page to its entry, and the entry back", () => {
  assert.match(
    pageAt("styles/links.md"),
    /^\[`TextLink`\]\(\/forma\/api-references\/components\/typography\/#textlink\), /m,
  );
  assert.match(
    pageAt("components/typography.md"),
    /^\*\*See also\*\* \[Guide: TextLink\]\(.*\) · \[Styles: Underlined link\]\(\/forma\/api-references\/styles\/links\/#underlined-link\)$/m,
  );
  // A name inside longer code, such as `<nav aria-label="…">`, stays code.
  assert.doesNotMatch(pageAt("styles/links.md"), /\[`<nav/);
});

test("links each style page to its Foundations or Patterns guide", () => {
  assert.match(
    pageAt("styles/color.md"),
    /^\*\*See also\*\* \[Guide: Color\]\(\/forma\/foundations\/color\/\)$/m,
  );
  assert.match(
    pageAt("styles/fields.md"),
    /^\*\*See also\*\* \[Guide: Fields\]\(\/forma\/patterns\/fields\/\)$/m,
  );
});

test("lists fluid sizes as their range, and the tokens that bound them under them", () => {
  const spacing = pageAt("styles/spacing.md");
  assert.match(
    spacing,
    /^\| `--space-1` +\| 6px to 8px +\| From `--space-1-min` and `--space-1-max`/m,
  );
  assert.doesNotMatch(spacing, /^\| `--space-1-min`/m);
});

test("labels each style table: Properties for tokens, Classes for classes", () => {
  assert.match(pageAt("styles/menus.md"), /^\*\*Classes\*\*\n\n\| Class /m);
  assert.match(
    pageAt("styles/spacing.md"),
    /^\*\*Properties\*\*\n\n\| Property /m,
  );
  assert.match(
    pageAt("styles/color.md"),
    /^\*\*Properties\*\*\n\n\| Property +\| Light /m,
  );
});

test("escapes a pipe inside a table cell", () => {
  const unescaped = pages.flatMap(({ path, markdown }) =>
    markdown
      .split("\n")
      .filter((line) => line.startsWith("| "))
      .filter((line) =>
        /`[^`|]*(?<!\\)\|[^`]*`/.test(line.replace(/\|(?=\s)|(?<=\s)\|/g, "")),
      )
      .map((line) => `${path}: ${line}`),
  );
  assert.deepEqual(unescaped, []);
});

test("ends every component's guide with the one sentence that links its entry", () => {
  const wrong = COMPONENTS.filter((entry) => {
    const guide = readFileSync(
      `docs/components/${entry.folder}/${componentSlug(entry.name)}.md`,
      "utf8",
    );
    const last = guide
      .trim()
      .split(/\n\s*\n/)
      .at(-1)!
      .replace(/\s+/g, " ");
    return (
      last !==
      `View the properties of \`${entry.name}\` in the [Components API Reference](${componentReferenceHref(entry)}).`
    );
  }).map((entry) => entry.name);
  assert.deepEqual(wrong, []);
});
