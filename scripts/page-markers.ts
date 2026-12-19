/*
 * Reads the markers of the documentation's Markdown pages, for the example build, the docs bundle, `pnpm run check` and
 * the tests. The examples are in docs/examples/, a folder per page by the page's file name. A page of docs/ shows its
 * examples with HTML comments, each alone on its line and in its paragraph, that name a file by its path from the
 * page's folder, as a link to a picture does:
 *
 * - `<!-- render: ../../examples/notice/tones.astro [codeless] [options] -->`, an example drawn in a frame, with its
 *   code under it, or without its code when it is `codeless`. The options, space separated, tell how the frame shows
 *   it: `variant=full` for a sample that reaches the frame's edges; `height=<rem>` for a whole page in a frame of that
 *   height, with `layoutWidth=<rem>` and `narrowHeight=<rem>` when it has them.
 * - `<!-- code: ../../examples/theme-restore/head.astro -->`, a file's code alone, for a file that is not a page's
 *   content, such as a `<head>`.
 *
 * A page names only files of its own folder, `examples/<page file name>/`, so two pages with examples never share a
 * file name. Every file of that folder is named by one marker. The files the examples share, such as the sample media
 * and the token tables, are in `examples/_shared/`, which no marker names; no page path has a part that starts with _,
 * so no page takes it as its folder; no file sits at the root of docs/examples/. An example's built page sits beside its file, at the
 * file's path without `.astro` (`examples/notice/tones.astro` is drawn at `examples/notice/tones/index.html`), and the
 * Help site serves it at `/<product>/<version>/examples/notice/tones/`, so no page may be `examples.md`. A page's text
 * may link an example as it links a picture, `[the tones](../../examples/notice/tones.astro)`, which Help points at the
 * built page: the file must be one a `render` marker draws. The Help site builds every version from its docs bundle, so
 * `readPages` refuses any problem, with the page and the line, before a release. A fenced code block indented four
 * spaces or more, such as in a list item, is read as text, so a page shows a marker as an example in a fence at the
 * margin or in a code span.
 *
 * Run it from the repository's root to check docs/:
 *
 *     node scripts/page-markers.ts
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { basename, dirname, join, posix, relative } from "node:path";
import { fileURLToPath } from "node:url";

/** The folder at docs/'s root that holds the examples, one sub-folder per page, and the files they share. */
const SOURCE_FOLDER = "examples";

/** The folder of docs/examples/ that holds the files the examples share; it starts with _, which no page path does. */
const SHARED_FOLDER = "_shared";

/** A `render` or a `code` marker of a page. */
export interface Example {
  /**
   * Its file's path inside docs/ without `.astro`, such as `examples/notice/tones`: the folder that holds its built
   * page, `index.html`, beside the file.
   */
  path: string;
  /** Its file, as an absolute path. */
  file: string;
  /** Which marker names the file: `render` draws it in a frame, `code` shows only its text. */
  kind: "render" | "code";
  /** Whether Help shows the file's text as code: under its frame, unless the `render` marker is `codeless`. */
  code: boolean;
  /** Whether it is a whole page, which Help shows in a frame of its `height`. */
  frame: boolean;
  /**
   * The options that tell how its frame shows it, as the marker writes them, `codeless` left out, such as
   * `height=41 layoutWidth=64`: empty when there are none, and always for a `code` marker.
   */
  options: string;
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
  // A bare word: the frame alone, such as a token preview, whose file is no code a reader would copy.
  codeless: (value) => value === undefined,
  // A whole page fills its frame, so only a sample takes the full variant.
  variant: (value, options) => value === "full" && !options.has("height"),
  height: isPositive,
  layoutWidth: (value, options) => isPositive(value) && options.has("height"),
  narrowHeight: (value, options) => isPositive(value) && options.has("height"),
};

/** Whether `path`, a path inside docs/, is in docs/examples/. */
const isSource = (path: string) => path.startsWith(`${SOURCE_FOLDER}/`);

/** Whether `path`, a path inside docs/, is in docs/examples/_shared/. */
const isShared = (path: string) =>
  path.startsWith(`${SOURCE_FOLDER}/${SHARED_FOLDER}/`);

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

/** A link of a page's text to a file of docs/examples/, by the file's path inside docs/ and the link's line. */
interface ExampleLink {
  page: string;
  number: number;
  target: string;
  file: string;
}

/** What one page's reading adds to, and checks against, the others'. */
interface Reading {
  /** The page and line of the marker that names each file, by the file's path inside docs/. */
  named: Map<string, string>;
  /** The page that has examples in each folder of docs/examples/, by the folder's name. */
  owners: Map<string, string>;
  links: ExampleLink[];
  problems: string[];
}

/** Reads one page, `path` its path inside docs/ without `.md`, adding what it names and what is wrong to `reading`. */
const readPage = (docs: string, path: string, reading: Reading): Page => {
  const { named, owners, links, problems } = reading;
  const page: Page = { path, examples: [] };
  const problem = (line: number | undefined, message: string) =>
    problems.push(`docs/${path}.md${line ? `:${line}` : ""}: ${message}`);
  // Built files and the examples' shared files take names that start with _, such as examples/_astro/ and examples/_shared/.
  if (/(^|\/)_/.test(path))
    problem(
      undefined,
      "a page path with a part that starts with _ collides with built files, such as examples/_astro/",
    );
  if (path === SOURCE_FOLDER)
    problem(
      undefined,
      "a page at examples/ would take the address of the example pages: choose another name",
    );
  const folder = dirname(path) === "." ? "" : dirname(path);
  const own = `${"../".repeat(folder ? folder.split("/").length : 0)}${SOURCE_FOLDER}/${basename(path)}/`;
  const ownFile = new RegExp(
    `^${own.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}[a-z0-9-]+\\.astro$`,
  );
  const { lines, text, start } = textLines(
    readFileSync(join(docs, `${path}.md`), "utf8"),
  );
  for (const { line, number } of text) {
    // A marker or a link written in a code span, such as on a page that tells of them, is text.
    const prose = line.replace(/(`+)(?:(?!\1)[\s\S])*?\1/g, "");
    for (const link of prose.matchAll(/\]\(([^()\s]+)(?:\s+"[^"]*")?\)/g)) {
      const target = link[1]!;
      if (/^([a-z][a-z0-9+.-]*:|\/|#)/i.test(target)) continue;
      const file = posix.normalize(posix.join(folder, target));
      if (isSource(file)) links.push({ page: path, number, target, file });
    }
    const found = /<!--\s*([A-Za-z][\w-]*)\s*:/.exec(prose);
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
    if (isShared(posix.normalize(posix.join(folder, target!)))) {
      problem(
        number,
        `${target} is a file the examples share, in ${SOURCE_FOLDER}/${SHARED_FOLDER}/: a marker names only a file of the page's own folder`,
      );
      continue;
    }
    if (!ownFile.test(target!)) {
      problem(
        number,
        `${target} is not a file of the page's own ${own} folder, named in lowercase words and dashes, ending in .astro`,
      );
      continue;
    }
    const file = posix.join(folder, target!);
    if (!existsSync(join(docs, file))) {
      problem(number, `docs/${file} is not there`);
      continue;
    }
    const owner = owners.get(basename(path));
    if (owner !== undefined && owner !== path) {
      problem(
        number,
        `docs/${owner}.md has examples in ${SOURCE_FOLDER}/${basename(path)}/ too: rename one of the two pages`,
      );
      continue;
    }
    owners.set(basename(path), path);
    const first = named.get(file);
    if (first) {
      problem(
        number,
        `${first} names docs/${file} already: one marker per file, a render marker shows the code too unless it is codeless`,
      );
      continue;
    }
    named.set(file, `docs/${path}.md:${number}`);
    page.examples.push({
      path: file.slice(0, -".astro".length),
      file: join(docs, file),
      kind: kind as Example["kind"],
      code: kind === "code" || !options.has("codeless"),
      frame: options.has("height"),
      options: rest.filter((option) => option !== "codeless").join(" "),
    });
  }
  return page;
};

/**
 * The Markdown pages of `docs`, in a fixed order, with their examples. Throws with every problem of every page, each
 * with its page and line, and with every file of docs/examples/ that no marker names.
 */
export const readPages = (docs: string) => {
  const reading: Reading = {
    named: new Map(),
    owners: new Map(),
    links: [],
    problems: [],
  };
  const { named, links, problems } = reading;
  const files = filesUnder(docs);
  for (const file of files.filter((path) => path.endsWith(".mdx")))
    problems.push(
      `docs/${file}: an MDX page: the Help site reads Markdown pages only, write .md`,
    );
  for (const file of files.filter(
    (path) => path.endsWith(".md") && isSource(path),
  ))
    problems.push(
      `docs/${file}: a page in ${SOURCE_FOLDER}/, which holds only examples, so the Help site never shows it`,
    );
  const pages = files
    .filter((file) => file.endsWith(".md") && !isSource(file))
    .map((file) => readPage(docs, file.slice(0, -".md".length), reading));
  for (const file of files.filter(isSource))
    if (dirname(file) === SOURCE_FOLDER)
      problems.push(
        `docs/${file}: a file at the root of ${SOURCE_FOLDER}/: an example goes in its page's folder, a file the examples share in ${SOURCE_FOLDER}/${SHARED_FOLDER}/`,
      );
    // The files of docs/examples/_shared/, such as the sample media and the token tables, are no example of their own.
    else if (!named.has(file) && !isShared(file))
      problems.push(
        `docs/${file}: no marker names it, so it would never be built nor shown`,
      );
  const drawn = new Set(
    pages.flatMap(({ examples }) =>
      examples
        .filter(({ kind }) => kind === "render")
        .map(({ path }) => `${path}.astro`),
    ),
  );
  for (const { page, number, target, file } of links)
    if (!drawn.has(file))
      problems.push(
        `docs/${page}.md:${number}: ${target} links ${existsSync(join(docs, file)) ? `docs/${file}, which no render marker draws` : `docs/${file}, which is not there`}, so the link would lead to no example`,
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
    const render = markers.filter(({ kind }) => kind === "render");
    console.log(
      `Checked the markers of ${pages.length} pages: ${render.length} render (${render.filter(({ code }) => !code).length} codeless) and ${markers.length - render.length} code markers`,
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
