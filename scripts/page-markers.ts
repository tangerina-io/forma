/*
 * Reads the markers of the documentation's Markdown pages, for the example build, the docs bundle, `npm run check` and
 * the tests. A page of docs/ shows its examples with HTML comments, each alone on its line and in its paragraph, that
 * name a file by its path from the page's folder:
 *
 * - `<!-- render: _examples/<page>/<name>.astro [options] -->`, an example drawn in a frame. The options, space
 *   separated, tell how the frame shows it: `variant=full` for a sample that reaches the frame's edges; `height=<rem>`
 *   for a whole page in a frame of that height, with `layoutWidth=<rem>` and `narrowHeight=<rem>` when it has them.
 * - `<!-- code: _examples/<page>/<name>.astro -->`, a file's code. Under its `render` marker, it shows the example's
 *   code; alone, it shows a file that is not a page's content, such as a `<head>`.
 *
 * A page names only files of its own folder `_examples/<page file name>/`. Every file of an `_examples/` folder is
 * named by one `render` marker, one `code` marker or one of each, but those of `docs/_examples/` itself, which the
 * examples share, such as the sample media and the token tables. An example's built page sits beside its file, at the
 * file's path without `.astro` (`components/content/_examples/notice/tones.astro` is drawn at
 * `components/content/_examples/notice/tones/index.html`). The Help site builds every version from its docs bundle, so
 * `readPages` refuses any problem, with the page and the line, before a release. A fenced code block indented four
 * spaces or more, such as in a list item, is read as text, so a page shows a marker as an example in a fence at the
 * margin or in a code span.
 *
 * Run it from the repository's root to check docs/:
 *
 *     node scripts/page-markers.ts
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { basename, dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

/** The folder beside a page that holds its examples, one sub-folder per page, and the shared files at docs/'s root. */
const SOURCE_FOLDER = "_examples";

/** A `render` or a `code` marker of a page. */
export interface Example {
  /**
   * Its file's path inside docs/ without `.astro`, such as `components/content/_examples/notice/tones`: the folder
   * that holds its built page, `index.html`, beside the file.
   */
  path: string;
  /** Its file, as an absolute path. */
  file: string;
  /** Which marker names the file: `render` draws it in a frame, `code` shows its text. */
  kind: "render" | "code";
  /** Whether it is a whole page, which Help shows in a frame of its `height`. */
  frame: boolean;
}

/** One Markdown page of docs/: its path without `.md`, and what it shows. */
export interface Page {
  path: string;
  examples: Example[];
}

const KINDS = ["render", "code"];

const isPositive = (value: string | undefined) =>
  /^\d+(\.\d+)?$/.test(value ?? "") && Number(value) > 0;

/** The options a `render` marker takes, each with the test of its value, given all the marker's options. */
const RENDER_OPTIONS: Record<
  string,
  (
    value: string | undefined,
    options: Map<string, string | undefined>,
  ) => boolean
> = {
  // A whole page fills its frame, so only a sample takes the full variant.
  variant: (value, options) => value === "full" && !options.has("height"),
  height: isPositive,
  layoutWidth: (value, options) => isPositive(value) && options.has("height"),
  narrowHeight: (value, options) => isPositive(value) && options.has("height"),
};

/** Whether `path`, a path inside docs/, is in an `_examples/` folder. */
const isSource = (path: string) => path.split("/").includes(SOURCE_FOLDER);

/** The files under `folder`, as sorted paths relative to it, leaving out hidden ones such as .DS_Store. */
export const filesUnder = (folder: string) =>
  readdirSync(folder, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) =>
      relative(folder, join(entry.parentPath, entry.name)).replaceAll(
        "\\",
        "/",
      ),
    )
    .filter((path) => !path.split("/").some((part) => part.startsWith(".")))
    .sort();

/** The lines of `source` that are Markdown text: neither its front matter nor inside a fenced code block. */
const textLines = (source: string) => {
  // A checkout with Windows line endings reads the same.
  const lines = source.split(/\r?\n/);
  const text: { line: string; number: number }[] = [];
  let fence: string | undefined;
  let start = 0;
  if (lines[0] === "---") {
    const end = lines.indexOf("---", 1);
    if (end > 0) start = end + 1;
  }
  for (let index = start; index < lines.length; index += 1) {
    const line = lines[index]!;
    const opening = /^ {0,3}(`{3,}|~{3,})/.exec(line)?.[1];
    if (fence) {
      const closing = /^ {0,3}(`{3,}|~{3,})\s*$/.exec(line)?.[1];
      if (closing?.[0] === fence[0] && closing.length >= fence.length)
        fence = undefined;
      continue;
    }
    if (opening) {
      fence = opening;
      continue;
    }
    text.push({ line, number: index + 1 });
  }
  return { lines, text, start };
};

/**
 * Reads one page, `path` its path inside docs/ without `.md`, adding the kinds of marker that name each file to `named`
 * and what is wrong with it to `problems`.
 */
const readPage = (
  docs: string,
  path: string,
  named: Map<string, Set<Example["kind"]>>,
  problems: string[],
): Page => {
  const page: Page = { path, examples: [] };
  const problem = (line: number | undefined, message: string) =>
    problems.push(`docs/${path}.md${line ? `:${line}` : ""}: ${message}`);
  // The built example pages share their files in _astro/, beside the pages.
  if (/(^|\/)_/.test(path))
    problem(
      undefined,
      "a page path with a part that starts with _ collides with the example pages' _astro/ and _examples/ folders",
    );
  const folder = dirname(path) === "." ? "" : `${dirname(path)}/`;
  const own = `${SOURCE_FOLDER}/${basename(path)}/`;
  const { lines, text, start } = textLines(
    readFileSync(join(docs, `${path}.md`), "utf8"),
  );
  for (const { line, number } of text) {
    // A marker written in a code span, such as on a page that tells of them, is text.
    const found = /<!--\s*([A-Za-z][\w-]*)\s*:/.exec(
      line.replace(/(`+)(?:(?!\1)[\s\S])*?\1/g, ""),
    );
    if (!found) continue;
    const kind = found[1]!;
    if (!KINDS.includes(kind)) {
      problem(
        number,
        `an unknown marker, ${kind}: a page has only render and code markers`,
      );
      continue;
    }
    const marker = /^<!-- (render|code): (\S+(?: \S+)*) -->$/.exec(line);
    if (!marker) {
      problem(
        number,
        `a ${kind} marker is <!-- ${kind}: … -->, alone on its line, with one space between its parts`,
      );
      continue;
    }
    // The closing line of the front matter stands for a blank line before the first paragraph.
    const before = number - 1 === start ? "" : lines[number - 2];
    if (before?.trim() || lines[number]?.trim())
      problem(
        number,
        `a ${kind} marker stands alone in its paragraph, with a blank line before and after it`,
      );
    const [target, ...rest] = marker[2]!.split(" ");
    const options = new Map<string, string | undefined>();
    for (const option of rest) {
      const [key, value] = option.split(/=(.*)/s) as [string, string?];
      if (options.has(key)) problem(number, `${option} is given twice`);
      options.set(key, value);
    }
    if (kind === "code" && rest.length > 0)
      problem(number, `a code marker takes no option, not ${rest.join(" ")}`);
    if (kind === "render")
      for (const [key, value] of options)
        if (!RENDER_OPTIONS[key]?.(value, options))
          problem(
            number,
            `a render marker does not take ${value === undefined ? key : `${key}=${value}`}`,
          );
    const ownFile = new RegExp(
      `^${own.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}[a-z0-9-]+\\.astro$`,
    );
    if (!ownFile.test(target!)) {
      problem(
        number,
        `${target} is not a file of the page's own ${own} folder, named in lowercase words and dashes, ending in .astro`,
      );
      continue;
    }
    const file = `${folder}${target}`;
    if (!existsSync(join(docs, file))) {
      problem(number, `docs/${file} is not there`);
      continue;
    }
    const kinds = named.get(file) ?? new Set<Example["kind"]>();
    if (kinds.has(kind as Example["kind"])) {
      problem(number, `a second ${kind} marker names docs/${file}`);
      continue;
    }
    named.set(file, kinds.add(kind as Example["kind"]));
    page.examples.push({
      path: file.slice(0, -".astro".length),
      file: join(docs, file),
      kind: kind as Example["kind"],
      frame: options.has("height"),
    });
  }
  return page;
};

/**
 * The Markdown pages of `docs`, in a fixed order, with their examples. Throws with every problem of every page, each
 * with its page and line, and with every file of an `_examples/` folder that no marker names.
 */
export const readPages = (docs: string) => {
  const problems: string[] = [];
  const named = new Map<string, Set<Example["kind"]>>();
  const files = filesUnder(docs);
  for (const file of files.filter((path) => path.endsWith(".mdx")))
    problems.push(
      `docs/${file}: an MDX page: the Help site reads Markdown pages only, write .md`,
    );
  const pages = files
    .filter((file) => file.endsWith(".md") && !isSource(file))
    .map((file) =>
      readPage(docs, file.slice(0, -".md".length), named, problems),
    );
  for (const file of files.filter(isSource))
    // The files of docs/_examples/ itself are shared by every page's examples, such as the sample media and the token
    // tables.
    if (!named.has(file) && dirname(file) !== SOURCE_FOLDER)
      problems.push(
        `docs/${file}: no marker names it, so it would never be built nor shown`,
      );
  if (problems.length > 0)
    throw new Error(
      `the documentation's pages are not right:\n${problems.join("\n")}`,
    );
  return pages;
};

const main = () => {
  const docs = fileURLToPath(new URL("../docs", import.meta.url));
  try {
    const pages = readPages(docs);
    const markers = pages.flatMap(({ examples }) => examples);
    const count = (kind: Example["kind"]) =>
      markers.filter((marker) => marker.kind === kind).length;
    console.log(
      `Checked the markers of ${pages.length} pages: ${count("render")} render and ${count("code")} code markers`,
    );
    return 0;
  } catch (error) {
    console.error(`error: ${(error as Error).message}`);
    return 1;
  }
};

// Run, not imported, as the example build, the docs bundle and the tests import `readPages`.
if (process.argv[1] === fileURLToPath(import.meta.url))
  process.exitCode = main();
