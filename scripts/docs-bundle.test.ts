import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { gunzipSync } from "node:zlib";
import { bundle } from "./docs-bundle.ts";
import { COMPONENTS } from "./catalog.ts";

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

// Help draws each built page and shows the source beside it, so both sit at their paths inside docs/.
test("packs the examples' sources, and the built example pages beside them", (context) => {
  const root = folder();
  context.after(() => rmSync(root, { recursive: true, force: true }));
  const docs = join(root, "docs");
  const examples = join(root, "built");
  const built = join(examples, "examples", "button", "one");
  mkdirSync(join(docs, "examples", "button"), { recursive: true });
  mkdirSync(join(docs, "examples", "_shared", "assets", "images"), {
    recursive: true,
  });
  mkdirSync(join(docs, "components"), { recursive: true });
  mkdirSync(join(examples, "examples", "_astro"), { recursive: true });
  mkdirSync(built, { recursive: true });
  writeFileSync(join(docs, "overview.md"), "# Overview\n");
  writeFileSync(
    join(docs, "examples", "_shared", "assets", "images", "sample.jpg"),
    "jpg",
  );
  writeFileSync(
    join(docs, "components", "button.md"),
    "<!-- render: ../examples/button/one.astro -->\n",
  );
  writeFileSync(join(docs, "examples", "button", "one.astro"), "<p>One</p>\n");
  writeFileSync(join(examples, "examples", "_astro", "page.css"), "body{}");
  writeFileSync(join(built, "index.html"), "<p>");

  assert.deepEqual(bundle(docs, join(root, "docs.tar.gz"), examples), [
    "components/button.md",
    "examples/_astro/page.css",
    "examples/_shared/assets/images/sample.jpg",
    "examples/button/one.astro",
    "examples/button/one/index.html",
    "overview.md",
  ]);
  assert.deepEqual(bundle(docs, join(root, "docs.tar.gz")), [
    "components/button.md",
    "examples/_shared/assets/images/sample.jpg",
    "examples/button/one.astro",
    "overview.md",
  ]);
});

test("refuses example pages with no examples/_astro folder, or a path docs/ holds too", (context) => {
  const root = folder();
  context.after(() => rmSync(root, { recursive: true, force: true }));
  const docs = join(root, "docs");
  const examples = join(root, "built");
  mkdirSync(docs);
  mkdirSync(join(examples, "examples", "_astro"), { recursive: true });
  writeFileSync(join(docs, "overview.md"), "# Overview\n");
  writeFileSync(join(examples, "overview.md"), "# Built\n");
  assert.throws(
    () => bundle(docs, join(root, "docs.tar.gz"), docs),
    /no examples\/_astro folder, so it is not the built example pages/,
  );
  assert.throws(
    () => bundle(docs, join(root, "docs.tar.gz"), examples),
    /both hold overview\.md, so one would hide the other/,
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

// Help builds every version from its bundle, so a page whose markers are wrong never reaches one.
test("refuses a page whose markers are wrong", (context) => {
  const root = folder();
  context.after(() => rmSync(root, { recursive: true, force: true }));
  writeFileSync(join(root, "overview.md"), "# Overview\n");
  writeFileSync(
    join(root, "page.md"),
    "<!-- render: examples/page/one.astro -->\n",
  );
  assert.throws(
    () => bundle(root, join(root, "docs.tar.gz")),
    /docs\/page\.md:1: docs\/examples\/page\/one\.astro is not there/,
  );
});

const docs = fileURLToPath(new URL("../docs/", import.meta.url));

// The Components page lists every component, so a new one in the catalog must be on it too.
test("the Components page of the Foundations lists every component of the catalog", () => {
  const listed = readFileSync(
    join(docs, "foundations", "components.md"),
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
