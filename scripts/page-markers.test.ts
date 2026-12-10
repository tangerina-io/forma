import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test, type TestContext } from "node:test";
import { fileURLToPath } from "node:url";
import { readPages } from "./page-markers.ts";

/** Reads a docs/ folder of `files`, by their paths inside it, returning it with what `readPages` reads. */
const read = (context: TestContext, files: Record<string, string>) => {
  const docs = mkdtempSync(join(tmpdir(), "forma-page-markers-"));
  context.after(() => rmSync(docs, { recursive: true, force: true }));
  for (const [path, text] of Object.entries(files)) {
    mkdirSync(dirname(join(docs, path)), { recursive: true });
    writeFileSync(join(docs, path), text);
  }
  return { docs, pages: readPages(docs) };
};

/** What `readPages` says is wrong with `files`, or nothing. */
const problems = (context: TestContext, files: Record<string, string>) => {
  try {
    read(context, files);
  } catch (error) {
    return (error as Error).message;
  }
  return "";
};

/** What is wrong with a page, `components/button.md`, of `text`, beside the example files `one` and `two`. */
const pageProblems = (context: TestContext, text: string) =>
  problems(context, {
    "components/button.md": text,
    "components/_examples/button/one.astro": "<p>One</p>\n",
    "components/_examples/button/two.astro": "<p>Two</p>\n",
  });

test("reads each marker of a page, in order, with its options", (context) => {
  const { docs, pages } = read(context, {
    "components/button.md": [
      "---\ntitle: Button\n---",
      "## Examples",
      "<!-- render: _examples/button/emphasis.astro -->",
      "<!-- code: _examples/button/emphasis.astro -->",
      "<!-- render: _examples/button/page.astro height=41 layoutWidth=64 narrowHeight=54 -->",
      "<!-- render: _examples/button/wide.astro variant=full -->",
      "<!-- code: _examples/button/head.astro -->",
      "",
    ].join("\n\n"),
    "components/_examples/button/emphasis.astro": "<p>Emphasis</p>\n",
    "components/_examples/button/page.astro": "<p>Page</p>\n",
    "components/_examples/button/wide.astro": "<p>Wide</p>\n",
    "components/_examples/button/head.astro": "<p>Head</p>\n",
    "_examples/sample.jpg": "jpg",
    "overview.md": "# Overview\n",
  });
  const folder = join(docs, "components", "_examples", "button");
  assert.deepEqual(pages, [
    {
      path: "components/button",
      examples: [
        {
          path: "components/_examples/button/emphasis",
          file: join(folder, "emphasis.astro"),
          kind: "render",
          frame: false,
        },
        {
          path: "components/_examples/button/emphasis",
          file: join(folder, "emphasis.astro"),
          kind: "code",
          frame: false,
        },
        {
          path: "components/_examples/button/page",
          file: join(folder, "page.astro"),
          kind: "render",
          frame: true,
        },
        {
          path: "components/_examples/button/wide",
          file: join(folder, "wide.astro"),
          kind: "render",
          frame: false,
        },
        {
          path: "components/_examples/button/head",
          file: join(folder, "head.astro"),
          kind: "code",
          frame: false,
        },
      ],
    },
    { path: "overview", examples: [] },
  ]);
});

test("leaves markers written as code alone", (context) => {
  const { pages } = read(context, {
    "page.md": [
      "Write `<!-- render: _examples/page/one.astro -->` alone.",
      "Write ``<!-- render: `one` -->`` with a code span inside.",
      "```md\n<!-- render: _examples/page/one.astro -->\n```",
      "~~~~md\n```\n<!-- code: wrong -->\n```\n~~~~",
      "<!-- prettier-ignore -->",
      "",
    ].join("\n\n"),
  });
  assert.deepEqual(pages, [{ path: "page", examples: [] }]);
});

test("reads a marker right after the front matter, with Windows line endings", (context) => {
  const { docs, pages } = read(context, {
    "page.md":
      "---\r\ntitle: Page\r\n---\r\n<!-- code: _examples/page/one.astro -->\r\n\r\nText.\r\n",
    "_examples/page/one.astro": "<p>One</p>\n",
  });
  assert.deepEqual(pages, [
    {
      path: "page",
      examples: [
        {
          path: "_examples/page/one",
          file: join(docs, "_examples", "page", "one.astro"),
          kind: "code",
          frame: false,
        },
      ],
    },
  ]);
});

test("refuses a malformed or unknown marker, with its page and line", (context) => {
  assert.match(
    pageProblems(context, "<!-- example: components/button/one -->\n"),
    /docs\/components\/button\.md:1: an unknown marker, example/,
  );
  assert.match(
    pageProblems(context, "<!--render: _examples/button/one.astro -->\n"),
    /:1: a render marker is <!-- render: … -->/,
  );
  assert.match(
    pageProblems(context, "Text <!-- render: _examples/button/one.astro -->\n"),
    /a render marker is <!-- render: … -->, alone on its line/,
  );
  assert.match(
    pageProblems(
      context,
      "Text.\n<!-- render: _examples/button/one.astro -->\n",
    ),
    /:2: a render marker stands alone in its paragraph/,
  );
  assert.match(
    pageProblems(context, "<!-- render: -->\n"),
    /a render marker is/,
  );
});

test("refuses an option a marker does not take", (context) => {
  const render = (options: string) =>
    pageProblems(
      context,
      `<!-- render: _examples/button/one.astro ${options} -->\n`,
    );
  assert.match(render("heigth=41"), /does not take heigth=41/);
  assert.match(render("height=41rem"), /does not take height=41rem/);
  assert.match(render("height=0"), /does not take height=0/);
  assert.match(render("layoutWidth=64"), /does not take layoutWidth=64/);
  assert.match(render("variant=ful"), /does not take variant=ful/);
  assert.match(render("codeless"), /does not take codeless/);
  assert.match(render("height=41 height=42"), /height=42 is given twice/);
  assert.doesNotMatch(render("variant=full"), /does not take/);
  assert.match(render("height=41 variant=full"), /does not take variant=full/);
  assert.match(
    pageProblems(
      context,
      "<!-- code: _examples/button/one.astro variant=full -->\n",
    ),
    /a code marker takes no option, not variant=full/,
  );
});

test("refuses a file outside the page's own folder, missing or named twice by one kind", (context) => {
  assert.match(
    pageProblems(context, "<!-- render: _examples/tabs/one.astro -->\n"),
    /_examples\/tabs\/one\.astro is not a file of the page's own _examples\/button\/ folder/,
  );
  assert.match(
    pageProblems(
      context,
      "<!-- render: _examples/button/../button/one.astro -->\n",
    ),
    /is not a file of the page's own/,
  );
  assert.match(
    pageProblems(context, "<!-- render: _examples/button/One.astro -->\n"),
    /is not a file of the page's own/,
  );
  assert.match(
    pageProblems(context, "<!-- code: _examples/button/three.astro -->\n"),
    /docs\/components\/_examples\/button\/three\.astro is not there/,
  );
  assert.match(
    pageProblems(
      context,
      [
        "<!-- render: _examples/button/one.astro -->",
        "<!-- code: _examples/button/one.astro -->",
        "<!-- render: _examples/button/two.astro -->",
        "<!-- render: _examples/button/one.astro -->",
        "",
      ].join("\n\n"),
    ),
    /:7: a second render marker names docs\/components\/_examples\/button\/one\.astro/,
  );
  assert.match(
    pageProblems(
      context,
      [
        "<!-- code: _examples/button/one.astro -->",
        "<!-- render: _examples/button/two.astro -->",
        "<!-- code: _examples/button/one.astro -->",
        "",
      ].join("\n\n"),
    ),
    /:5: a second code marker names docs\/components\/_examples\/button\/one\.astro/,
  );
  // A file shown both drawn and as code, or only one of the two, is named as it should be.
  assert.equal(
    pageProblems(
      context,
      [
        "<!-- render: _examples/button/one.astro -->",
        "<!-- code: _examples/button/one.astro -->",
        "<!-- code: _examples/button/two.astro -->",
        "",
      ].join("\n\n"),
    ),
    "",
  );
});

// A file no marker names is never built nor shown, and would drift from the components it shows.
test("refuses a source file no marker names, but the shared ones", (context) => {
  const message = pageProblems(
    context,
    "<!-- render: _examples/button/one.astro -->\n",
  );
  assert.match(
    message,
    /docs\/components\/_examples\/button\/two\.astro: no marker names it/,
  );
  assert.doesNotMatch(message, /one\.astro/);
  assert.equal(
    problems(context, { "_examples/sample.jpg": "jpg", "page.md": "Text.\n" }),
    "",
  );
  assert.match(
    problems(context, { "_examples/page/one.astro": "<p>One</p>\n" }),
    /docs\/_examples\/page\/one\.astro: no marker names it/,
  );
});

test("refuses MDX pages and page paths that collide with the example pages", (context) => {
  assert.match(
    problems(context, { "page.mdx": "Text.\n" }),
    /docs\/page\.mdx: an MDX page/,
  );
  assert.match(
    problems(context, { "_astro/page.md": "Text.\n" }),
    /docs\/_astro\/page\.md: a page path/,
  );
  assert.match(
    problems(context, { "_drafts/page.md": "Text.\n" }),
    /docs\/_drafts\/page\.md: a page path/,
  );
});

// The release fails on any problem, so the documentation as it is must read with none.
test("reads the documentation with no problem", () => {
  const pages = readPages(fileURLToPath(new URL("../docs/", import.meta.url)));
  assert.ok(pages.some(({ examples }) => examples.length > 0));
});
