/*
 * Builds the examples the Help site shows on the documentation pages, each at the path of its source inside docs/
 * (scripts/page-markers.ts), so the output lays over docs/ as it is. A `render` marker's file gets a static page
 * beside it, at its path without `.astro`: `examples/button/emphasis/index.html` for `examples/button/emphasis.astro`.
 * Their scripts, styles, font and media are in `examples/_astro/`, so everything built is under `examples/`, which Help
 * serves at `/<product>/<version>/examples/`. The route is in scripts/example-pages/; each page is drawn by the
 * package's `ExamplePage`, with the marker's options in its `example-frame` meta tag, so a page that finds the example
 * by its address alone frames it as the documentation does. The code Help shows is its file's text, which Help reads
 * beside the built page.
 *
 * The pages link their files under BASE, which whoever serves them replaces with the address the documentation version
 * is served at, such as `/forma/v1.2.0/`: each version of the documentation draws its examples with its own Forma. The
 * release workflow packs the folder with docs/ into the docs bundle (scripts/docs-bundle.ts --examples); Help builds it
 * itself for pages read from a local docs/ folder.
 *
 * Run it from the repository's root:
 *
 *     node scripts/examples-build.ts OUTPUT
 */
import { rmSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "astro";
import { fonts } from "../src/fonts.mjs";
import { readPages, type Example } from "./page-markers.ts";
import { tokenPreviews } from "./style-reference.ts";

/** The address the built pages link their files under, in place of the one they are served at. */
export const BASE = "/__examples__/";

const root = fileURLToPath(new URL("../", import.meta.url));
const pages = fileURLToPath(new URL("./example-pages/", import.meta.url));

/** The Vite plugin of the module `id`, whose code `source` writes when the build first imports it. */
const virtualModule = (id: string, source: () => string) => ({
  name: id,
  resolveId: (requested: string) => (requested === id ? `\0${id}` : undefined),
  load: (resolved: string) => (resolved === `\0${id}` ? source() : undefined),
});

/**
 * The code of `virtual:examples`, which imports the file of each `render` marker, and none that only a `code` marker
 * names: code shown alone, such as a whole `<head>`, is not a page's content.
 */
const examplesSource = (examples: Example[]) => {
  const drawn = examples.filter(({ kind }) => kind === "render");
  const lines = drawn.map(
    ({ file }, index) => `import example${index} from ${JSON.stringify(file)};`,
  );
  const entries = drawn.map(
    ({ path, frame, options }, index) =>
      `{ path: ${JSON.stringify(path)}, frame: ${frame}, options: ${JSON.stringify(options)}, Example: example${index} }`,
  );
  return `${lines.join("\n")}\nexport default [${entries.join(", ")}];\n`;
};

/** Writes the example pages into `output`, replacing what it held. */
export const buildExamples = async (output: string) => {
  const outDir = resolve(output);
  const examples = readPages(join(root, "docs")).flatMap(
    ({ examples }) => examples,
  );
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
    // The shared files sit inside the folder Help serves the examples from, so one address prefix holds all.
    build: { format: "directory", assets: "examples/_astro" },
    fonts,
    devToolbar: { enabled: false },
    logLevel: "warn",
    vite: {
      build: { cssTarget: "safari15.4" },
      // An example imports the package by its name, as a reader's site does, and draws this copy of it. An alias
      // rather than the package's own "exports", as Vite expands an `import.meta.glob` only through an alias.
      resolve: {
        alias: [
          { find: /^@tangerina-io\/forma\//, replacement: `${root}src/` },
        ],
      },
      plugins: [
        virtualModule("virtual:examples", () => examplesSource(examples)),
        // The token tables draw the tokens as the Styles API Reference's own reader, a Node script, groups them.
        virtualModule(
          "virtual:token-previews",
          () => `export default ${JSON.stringify(tokenPreviews())};\n`,
        ),
      ],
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
