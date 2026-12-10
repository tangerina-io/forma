/*
 * Builds the live examples the Help site shows on the documentation pages: one static page per file of examples/ that
 * a `live-example` or `live-frame` placeholder names, at its path without `.astro`
 * (`components/interactive/button/emphasis/index.html`), and one per token preview of the Foundations pages,
 * `tokens/<page>/<section>/<kind>/` for `<!-- live-tokens: <page>#<section> preview=<kind> -->`, with their scripts,
 * styles, font and media in `_astro/`. The routes are in scripts/example-pages/; each page is drawn by the package's
 * `ExamplePage`.
 *
 * The pages link their files under BASE, which whoever serves them replaces with the address they are served at, such
 * as `/forma/v1.2.0/_examples/`: each version of the documentation draws its examples with its own Forma. The release
 * workflow packs the folder into the docs bundle (scripts/docs-bundle.ts --examples); Help builds it itself for pages
 * read from a local docs/ folder.
 *
 * Run it from the repository's root:
 *
 *     node scripts/examples-build.ts OUTPUT
 */
import { readdirSync, readFileSync, rmSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "astro";
import { fonts } from "../src/fonts.mjs";
import { tokenPreviews } from "./style-reference.ts";

/** The address the built pages link their files under, in place of the one they are served at. */
export const BASE = "/__examples__/";

const root = fileURLToPath(new URL("../", import.meta.url));
const pages = fileURLToPath(new URL("./example-pages/", import.meta.url));

/** The text of every Markdown page of docs/, in a fixed order. */
const docsPages = () => {
  const docs = new URL("../docs/", import.meta.url);
  return readdirSync(docs, { recursive: true })
    .map(String)
    .filter((path) => path.endsWith(".md"))
    .sort()
    .map((path) => readFileSync(new URL(path, docs), "utf8"));
};

/**
 * The examples the documentation draws, one per file a `live-example` or `live-frame` placeholder of docs/ names,
 * once each. A file is a sample or a whole page by the placeholder that names it, so two placeholders that disagree
 * stop the build.
 */
const askedExamples = () => {
  const found = new Map<string, boolean>();
  for (const text of docsPages())
    for (const [, kind, name] of text.matchAll(
      /<!-- live-(example|frame): (\S+)/g,
    )) {
      const frame = kind === "frame";
      if (found.get(name!) === !frame)
        throw new Error(
          `${name} is named by both a live-example and a live-frame placeholder`,
        );
      found.set(name!, frame);
    }
  return [...found].map(([name, frame]) => ({ name, frame }));
};

const EXAMPLES_MODULE = "virtual:examples";

/**
 * The module `virtual:examples`, which imports each example the documentation draws, and no other file: an example
 * shown only as code, such as a whole `<head>`, is not a page's content.
 */
const examplesModule = () => ({
  name: "examples",
  resolveId: (id: string) => (id === EXAMPLES_MODULE ? `\0${id}` : undefined),
  load(id: string) {
    if (id !== `\0${EXAMPLES_MODULE}`) return undefined;
    const examples = askedExamples();
    const lines = examples.map(
      ({ name }, index) =>
        `import example${index} from ${JSON.stringify(`${root}examples/${name}.astro`)};`,
    );
    const entries = examples.map(
      ({ name, frame }, index) =>
        `{ name: ${JSON.stringify(name)}, frame: ${frame}, Example: example${index} }`,
    );
    return `${lines.join("\n")}\nexport default [${entries.join(", ")}];\n`;
  },
});

/** The token previews the documentation asks for, one per `live-tokens` placeholder of docs/, in order, once each. */
const askedPreviews = () => {
  const found = new Map<string, { section: string; preview: string }>();
  for (const text of docsPages())
    for (const [, section, preview] of text.matchAll(
      /<!-- live-tokens: ([a-z-]+#[a-z-]+) preview=([a-z-]+) -->/g,
    ))
      found.set(`${section} ${preview}`, {
        section: section!,
        preview: preview!,
      });
  return [...found.values()];
};

/** Writes the example pages into `output`, replacing what it held. */
export const buildExamples = async (output: string) => {
  const outDir = resolve(output);
  rmSync(outDir, { recursive: true, force: true });
  await build({
    root,
    configFile: false,
    srcDir: pages,
    // The examples' media are imported, so there is nothing to copy as it is.
    publicDir: `${pages}public`,
    outDir,
    base: BASE,
    trailingSlash: "always",
    build: { format: "directory" },
    fonts,
    devToolbar: { enabled: false },
    logLevel: "warn",
    vite: {
      build: { cssTarget: "safari15.4" },
      plugins: [examplesModule()],
      define: {
        __TOKEN_PREVIEWS__: JSON.stringify({
          ...tokenPreviews(),
          previews: askedPreviews(),
        }),
      },
    },
  });
};

const main = async (args: string[]) => {
  if (args.length !== 1) {
    console.error("usage: node scripts/examples-build.ts OUTPUT");
    return 2;
  }
  try {
    await buildExamples(args[0]!);
    console.log(`Wrote the example pages to ${args[0]}`);
    return 0;
  } catch (error) {
    console.error(`error: ${(error as Error).message}`);
    return 1;
  }
};

// Exits rather than sets the code: a failed build leaves Vite's handles open, and Node would wait on them for good.
if (process.argv[1] === fileURLToPath(import.meta.url))
  process.exit(await main(process.argv.slice(2)));
