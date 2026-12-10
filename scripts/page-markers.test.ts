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
    "examples/button/one.astro": "<p>One</p>\n",
    "examples/button/two.astro": "<p>Two</p>\n",
  });

/** The paragraphs of a page, each a line, ending in a blank line. */
const paragraphs = (...lines: string[]) => [...lines, ""].join("\n\n");

test("reads each marker of a page, in order, with its options", (context) => {
  const { docs, pages } = read(context, {
    "components/button.md": paragraphs(
      "---\ntitle: Button\n---",
      "## Examples",
      "<!-- render: ../examples/button/emphasis.astro -->",
      "<!-- render: ../examples/button/page.astro height=41 layoutWidth=64 narrowHeight=54 -->",
      "<!-- render: ../examples/button/wide.astro codeless variant=full -->",
      "<!-- code: ../examples/button/head.astro -->",
    ),
    "examples/button/emphasis.astro": "<p>Emphasis</p>\n",
    "examples/button/page.astro": "<p>Page</p>\n",
    "examples/button/wide.astro": "<p>Wide</p>\n",
    "examples/button/head.astro": "<p>Head</p>\n",
    "examples/_shared/assets/images/sample.jpg": "jpg",
    "overview.md": "# Overview\n",
  });
  const folder = join(docs, "examples", "button");
  assert.deepEqual(pages, [
    {
      path: "components/button",
      examples: [
        {
          path: "examples/button/emphasis",
          file: join(folder, "emphasis.astro"),
          kind: "render",
          code: true,
          frame: false,
          options: "",
        },
        {
          path: "examples/button/page",
          file: join(folder, "page.astro"),
          kind: "render",
          code: true,
          frame: true,
          options: "height=41 layoutWidth=64 narrowHeight=54",
        },
        {
          path: "examples/button/wide",
          file: join(folder, "wide.astro"),
          kind: "render",
          code: false,
          frame: false,
          options: "variant=full",
        },
        {
          path: "examples/button/head",
          file: join(folder, "head.astro"),
          kind: "code",
          code: true,
          frame: false,
          options: "",
        },
      ],
    },
    { path: "overview", examples: [] },
  ]);
});

test("leaves markers written as code alone", (context) => {
  const { pages } = read(context, {
    "page.md": paragraphs(
      "Write `<!-- render: examples/page/one.astro -->` alone.",
      "Write ``<!-- render: `one` -->`` with a code span inside.",
      "```md\n<!-- render: examples/page/one.astro -->\n```",
      "~~~~md\n```\n<!-- code: wrong -->\n```\n~~~~",
      "Link `[one](examples/page/one.astro)` in a code span.",
      "<!-- prettier-ignore -->",
    ),
  });
  assert.deepEqual(pages, [{ path: "page", examples: [] }]);
});

test("reads a marker right after the front matter, with Windows line endings", (context) => {
  const { docs, pages } = read(context, {
    "page.md":
      "---\r\ntitle: Page\r\n---\r\n<!-- code: examples/page/one.astro -->\r\n\r\nText.\r\n",
    "examples/page/one.astro": "<p>One</p>\n",
  });
  assert.deepEqual(pages, [
    {
      path: "page",
      examples: [
        {
          path: "examples/page/one",
          file: join(docs, "examples", "page", "one.astro"),
          kind: "code",
          code: true,
          frame: false,
          options: "",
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
    pageProblems(context, "<!--render: ../examples/button/one.astro -->\n"),
    /:1: a render marker is <!-- render: … -->/,
  );
  assert.match(
    pageProblems(
      context,
      "Text <!-- render: ../examples/button/one.astro -->\n",
    ),
    /a render marker is <!-- render: … -->, alone on its line/,
  );
  assert.match(
    pageProblems(
      context,
      "Text.\n<!-- render: ../examples/button/one.astro -->\n",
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
      paragraphs(
        `<!-- render: ../examples/button/one.astro ${options} -->`,
        "<!-- render: ../examples/button/two.astro -->",
      ),
    );
  assert.match(render("heigth=41"), /does not take heigth=41/);
  assert.match(render("height=41rem"), /does not take height=41rem/);
  assert.match(render("height=0"), /does not take height=0/);
  assert.match(render("layoutWidth=64"), /does not take layoutWidth=64/);
  assert.match(render("variant=ful"), /does not take variant=ful/);
  assert.match(render("codeless=x"), /does not take codeless=x/);
  assert.match(render("codeless codeless"), /codeless is given twice/);
  assert.match(render("height=41 height=42"), /height=42 is given twice/);
  assert.equal(render("variant=full"), "");
  assert.equal(render("codeless"), "");
  assert.equal(render("codeless height=41 layoutWidth=64"), "");
  assert.match(render("height=41 variant=full"), /does not take variant=full/);
  assert.match(
    pageProblems(
      context,
      "<!-- code: ../examples/button/one.astro variant=full -->\n",
    ),
    /a code marker takes no option, not variant=full/,
  );
  assert.match(
    pageProblems(
      context,
      "<!-- code: ../examples/button/one.astro codeless -->\n",
    ),
    /a code marker takes no option, not codeless/,
  );
});

test("refuses a file outside the page's own folder, missing, or written another way", (context) => {
  assert.match(
    pageProblems(context, "<!-- render: ../examples/tabs/one.astro -->\n"),
    /\.\.\/examples\/tabs\/one\.astro is not a file of the page's own \.\.\/examples\/button\/ folder/,
  );
  // The path is written from the page's folder in one way only, as the Help site reads it.
  for (const target of [
    "../examples/button/../button/one.astro",
    "./../examples/button/one.astro",
    "../../docs/examples/button/one.astro",
    "examples/button/one.astro",
    "/examples/button/one.astro",
    "../examples/button/One.astro",
    "../examples/button/sub/one.astro",
  ])
    assert.match(
      pageProblems(context, `<!-- render: ${target} -->\n`),
      /is not a file of the page's own/,
      target,
    );
  assert.match(
    pageProblems(context, "<!-- code: ../examples/button/three.astro -->\n"),
    /docs\/examples\/button\/three\.astro is not there/,
  );
});

test("refuses a second marker of one file, of either kind", (context) => {
  assert.match(
    pageProblems(
      context,
      paragraphs(
        "<!-- render: ../examples/button/one.astro -->",
        "<!-- render: ../examples/button/two.astro -->",
        "<!-- render: ../examples/button/one.astro -->",
      ),
    ),
    /:5: docs\/components\/button\.md:1 names docs\/examples\/button\/one\.astro already: one marker per file/,
  );
  // A render marker shows the code already, so a code marker of its file would show it twice.
  assert.match(
    pageProblems(
      context,
      paragraphs(
        "<!-- render: ../examples/button/one.astro -->",
        "<!-- code: ../examples/button/one.astro -->",
        "<!-- render: ../examples/button/two.astro -->",
      ),
    ),
    /:3: docs\/components\/button\.md:1 names docs\/examples\/button\/one\.astro already/,
  );
  assert.equal(
    pageProblems(
      context,
      paragraphs(
        "<!-- render: ../examples/button/one.astro -->",
        "<!-- code: ../examples/button/two.astro -->",
      ),
    ),
    "",
  );
});

test("refuses two pages with examples that share a file name", (context) => {
  const files = {
    "components/button.md": "<!-- render: ../examples/button/one.astro -->\n",
    "patterns/button.md": "<!-- render: ../examples/button/two.astro -->\n",
    "examples/button/one.astro": "<p>One</p>\n",
    "examples/button/two.astro": "<p>Two</p>\n",
  };
  assert.match(
    problems(context, files),
    /docs\/patterns\/button\.md:1: docs\/components\/button\.md has examples in examples\/button\/ too: rename one of the two pages/,
  );
  // A page of the same name without examples takes no folder.
  assert.equal(
    problems(context, {
      ...files,
      "patterns/button.md": "Text.\n",
      "components/button.md": paragraphs(
        "<!-- render: ../examples/button/one.astro -->",
        "<!-- render: ../examples/button/two.astro -->",
      ),
    }),
    "",
  );
});

// A file no marker names is never built nor shown, and would drift from the components it shows.
test("refuses a source file no marker names, but the shared ones, and a file at the root of examples/", (context) => {
  const message = pageProblems(
    context,
    "<!-- render: ../examples/button/one.astro -->\n",
  );
  assert.match(
    message,
    /docs\/examples\/button\/two\.astro: no marker names it/,
  );
  assert.doesNotMatch(message, /one\.astro/);
  assert.equal(
    problems(context, {
      "examples/_shared/assets/images/sample.jpg": "jpg",
      "examples/_shared/components/TokenTable.astro": "<table />\n",
      "page.md": "Text.\n",
    }),
    "",
  );
  assert.match(
    problems(context, { "examples/sample.jpg": "jpg" }),
    /docs\/examples\/sample\.jpg: a file at the root of examples\//,
  );
  assert.match(
    problems(context, { "examples/page/one.astro": "<p>One</p>\n" }),
    /docs\/examples\/page\/one\.astro: no marker names it/,
  );
  assert.match(
    problems(context, { "examples/page/sub/one.astro": "<p>One</p>\n" }),
    /docs\/examples\/page\/sub\/one\.astro: no marker names it/,
  );
});

test("checks the links of a page's text to examples", (context) => {
  const files = {
    "components/button.md": paragraphs(
      "<!-- render: ../examples/button/one.astro -->",
      "<!-- code: ../examples/button/two.astro -->",
    ),
    "examples/button/one.astro": "<p>One</p>\n",
    "examples/button/two.astro": "<p>Two</p>\n",
  };
  const linked = (text: string) =>
    problems(context, { ...files, "components/tabs.md": text });
  // Any page may link an example another page draws, as it links a picture.
  assert.equal(
    linked(
      'See [the button](../examples/button/one.astro "One") and [Button](/forma/components/button/).\n',
    ),
    "",
  );
  assert.match(
    linked("See [the button](../examples/button/three.astro).\n"),
    /docs\/components\/tabs\.md:1: \.\.\/examples\/button\/three\.astro links docs\/examples\/button\/three\.astro, which is not there/,
  );
  // Only an example drawn in a frame has a page to open.
  assert.match(
    linked("Text.\n\nSee [the head](../examples/button/two.astro).\n"),
    /docs\/components\/tabs\.md:3: .* which no render marker draws/,
  );
  assert.match(
    problems(context, {
      ...files,
      "examples/_shared/assets/images/sample.jpg": "jpg",
      "components/tabs.md":
        "See [the sample](../examples/_shared/assets/images/sample.jpg).\n",
    }),
    /links docs\/examples\/_shared\/assets\/images\/sample\.jpg, which no render marker draws/,
  );
});

test("keeps the shared files to the examples", (context) => {
  const shared = {
    "examples/_shared/components/TokenTable.astro": "<table />\n",
  };
  // A marker never names a shared file, from a page of any name.
  assert.match(
    problems(context, {
      ...shared,
      "components/button.md":
        "<!-- render: ../examples/_shared/components/TokenTable.astro -->\n",
    }),
    /docs\/components\/button\.md:1: \.\.\/examples\/_shared\/components\/TokenTable\.astro is a file the examples share/,
  );
  assert.match(
    problems(context, {
      "examples/_shared/table.astro": "<table />\n",
      "components/shared.md":
        "<!-- render: ../examples/_shared/table.astro -->\n",
    }),
    /docs\/components\/shared\.md:1: \.\.\/examples\/_shared\/table\.astro is a file the examples share/,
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
  assert.match(
    problems(context, { "examples.md": "Text.\n" }),
    /docs\/examples\.md: a page at examples\/ would take the address of the example pages/,
  );
  assert.match(
    problems(context, { "examples/notes.md": "Text.\n" }),
    /docs\/examples\/notes\.md: a page in examples\//,
  );
  // Only the version's root is taken.
  assert.equal(problems(context, { "components/examples.md": "Text.\n" }), "");
});

// The release fails on any problem, so the documentation as it is must read with none.
test("reads the documentation with no problem", () => {
  const pages = readPages(fileURLToPath(new URL("../docs/", import.meta.url)));
  assert.ok(pages.some(({ examples }) => examples.length > 0));
});
