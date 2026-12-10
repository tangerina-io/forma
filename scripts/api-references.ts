/*
 * Writes the API reference pages of the documentation, docs/api-references/components/ and docs/api-references/styles/,
 * from the components' and the stylesheets' own source. The Help site shows them as the Components and the Styles API
 * Reference. Every page is formatted with the repository's Prettier settings, so `make format` leaves it as written.
 *
 * Run it from the repository's root:
 *
 *     node scripts/api-references.ts             writes docs/api-references
 *     node scripts/api-references.ts --output D  writes into the folder D instead
 *     node scripts/api-references.ts --check     fails when docs/api-references differs from what it would write
 *
 * It owns the folders it writes: a page it no longer writes is removed, so a renamed folder of components leaves no
 * stale page behind.
 */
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
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { format, resolveConfig } from "prettier";
import { componentPages } from "./component-reference.ts";
import type { ReferencePage } from "./markdown.ts";
import { stylePages } from "./style-reference.ts";

/** The documentation folder, whose pages an entry links to. */
const DOCS = "docs";
/** Where the pages go. */
const OUTPUT = `${DOCS}/api-references`;
/** The folders under the output that this script writes, and so owns. */
const FOLDERS = ["components", "styles"];

/** Every page, formatted as `make format` would format it in docs/api-references. */
export const referencePages = async (): Promise<ReferencePage[]> => {
  const options = await resolveConfig(`${OUTPUT}/page.md`);
  return Promise.all(
    [...componentPages(DOCS), ...stylePages(DOCS)].map(async (entry) => ({
      path: entry.path,
      markdown: await format(entry.markdown, {
        ...options,
        filepath: `${OUTPUT}/${entry.path}`,
      }),
    })),
  );
};

/** Writes `pages` into `output`, after removing the folders it owns there. */
const writePages = (pages: ReferencePage[], output: string) => {
  for (const folder of FOLDERS)
    rmSync(join(output, folder), { recursive: true, force: true });
  for (const entry of pages) {
    const file = join(output, entry.path);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, entry.markdown);
  }
};

/** The files under `folder`, as paths relative to it. */
const filesUnder = (folder: string): string[] =>
  existsSync(folder)
    ? readdirSync(folder, { recursive: true, withFileTypes: true })
        .filter((entry) => entry.isFile())
        .map((entry) =>
          relative(folder, join(entry.parentPath, entry.name)).replaceAll(
            "\\",
            "/",
          ),
        )
        .sort()
    : [];

/**
 * Writes the pages into a new folder of the system's temporary folder and compares them with docs/api-references,
 * so the pages there are never changed by a check. Returns the paths that differ, are missing or should not be there.
 */
const check = (pages: ReferencePage[]) => {
  const folder = mkdtempSync(join(tmpdir(), "forma-api-references-"));
  try {
    writePages(pages, folder);
    const problems: string[] = [];
    for (const owned of FOLDERS) {
      const written = filesUnder(join(folder, owned));
      const present = filesUnder(join(OUTPUT, owned));
      for (const path of written) {
        const target = join(OUTPUT, owned, path);
        if (!existsSync(target)) problems.push(`missing ${target}`);
        else if (
          readFileSync(target, "utf8") !==
          readFileSync(join(folder, owned, path), "utf8")
        )
          problems.push(`stale ${target}`);
      }
      for (const path of present)
        if (!written.includes(path))
          problems.push(`not generated ${join(OUTPUT, owned, path)}`);
    }
    return problems;
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
};

const main = async (args: string[]) => {
  const checking = args.length === 1 && args[0] === "--check";
  const output =
    args.length === 0
      ? OUTPUT
      : args.length === 2 && args[0] === "--output"
        ? args[1]
        : undefined;
  if (!checking && !output) {
    console.error(
      "usage: node scripts/api-references.ts [--output FOLDER | --check]",
    );
    return 2;
  }
  const pages = await referencePages();
  if (checking) {
    const problems = check(pages);
    if (problems.length > 0) {
      console.error(
        `${problems.join("\n")}\n${OUTPUT} differs from the source: run make api-references`,
      );
      return 1;
    }
    console.log(`${OUTPUT} matches the source (${pages.length} pages)`);
    return 0;
  }
  writePages(pages, output!);
  for (const entry of pages) console.log(join(output, entry.path));
  return 0;
};

// Run, not imported, as a test imports `referencePages`.
if (process.argv[1] === fileURLToPath(import.meta.url))
  process.exitCode = await main(process.argv.slice(2));
