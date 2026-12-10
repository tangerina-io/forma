/*
 * Adds one release to releases.json, the list of every release of Forma that the Help site reads when it builds.
 *
 * The release workflow downloads the bucket's forma/releases/releases.json, runs this script on it, uploads the
 * changelog it writes, then uploads releases.json after the release's own files, so the Help site never lists a file
 * that is not there yet. The script itself never touches the network: it writes the release notes into the release's
 * folder as changelog.md, and rewrites one JSON file.
 *
 * Run it from the repository's root, once the release's folder holds docs.tar.gz (scripts/docs-bundle.ts):
 *
 *     node scripts/update-releases.ts RELEASES_JSON --version 1.2.0 --notes-file notes.md --release-folder FOLDER
 *       [--date 2026-12-05]
 *
 * A missing RELEASES_JSON starts the list. A release of the same version is replaced (the release workflow skips a
 * version that releases.json already lists, so only a run by hand gets there), and the list stays sorted newest first.
 * Each release records:
 *
 * - `version`: MAJOR.MINOR.PATCH;
 * - `date`: the publication day, YYYY-MM-DD (UTC);
 * - `files`: every path under forma/releases/v<version>/ in the bucket: docs.tar.gz, the Markdown the Help site builds
 *   this version's pages from, and changelog.md, the release notes as written in the GitHub Release, which the Help
 *   site builds the Changelog from.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const DOCS_BUNDLE = "docs.tar.gz";
const CHANGELOG = "changelog.md";

/** One release, as releases.json lists it. */
export interface Release {
  version: string;
  date: string;
  files: string[];
}

/** The numbers of a MAJOR.MINOR.PATCH version, for sorting; throws for any other text. */
const versionKey = (version: string) => {
  const match = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.exec(version);
  if (!match)
    throw new Error(
      `"${version}" is not a release version: write MAJOR.MINOR.PATCH, such as 1.2.0`,
    );
  return [Number(match[1]), Number(match[2]), Number(match[3])];
};

const newestFirst = (a: { version: string }, b: { version: string }) => {
  const [x, y] = [versionKey(a.version), versionKey(b.version)];
  return y[0]! - x[0]! || y[1]! - x[1]! || y[2]! - x[2]!;
};

/** The releases of an existing releases.json, or none when there is none yet. */
const readReleases = (path: string): { version: string }[] => {
  if (!existsSync(path)) return [];
  let document: unknown;
  try {
    document = JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    throw new Error(`${path} is not JSON: ${(error as Error).message}`);
  }
  const releases = (document as { releases?: unknown } | null)?.releases;
  if (
    !Array.isArray(releases) ||
    !releases.every((release) => typeof release?.version === "string")
  )
    throw new Error(
      `${path} is not a releases list: expected {"releases": [{"version": ...}, ...]}`,
    );
  return releases;
};

/**
 * Writes `notes` to `<releaseFolder>/changelog.md`, and `releasesPath` with the release `version` added or replaced,
 * newest first. Returns that release.
 */
export const updateReleases = (options: {
  releasesPath: string;
  version: string;
  notes: string;
  date: string;
  releaseFolder: string;
}): Release => {
  const { releasesPath, version, notes, date, releaseFolder } = options;
  versionKey(version);
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    Number.isNaN(Date.parse(`${date}T00:00:00Z`))
  )
    throw new Error(`"${date}" is not a date: write YYYY-MM-DD`);
  if (!existsSync(join(releaseFolder, DOCS_BUNDLE)))
    throw new Error(
      `${join(releaseFolder, DOCS_BUNDLE)} is missing: run scripts/docs-bundle.ts first`,
    );
  const release: Release = { version, date, files: [DOCS_BUNDLE, CHANGELOG] };
  const releases = [
    ...readReleases(releasesPath).filter(
      (existing) => existing.version !== version,
    ),
    release,
  ].sort(newestFirst);
  const text = notes.replace(/\r\n/g, "\n").trim();
  writeFileSync(join(releaseFolder, CHANGELOG), text ? `${text}\n` : "");
  mkdirSync(dirname(releasesPath), { recursive: true });
  writeFileSync(releasesPath, `${JSON.stringify({ releases }, null, 2)}\n`);
  return release;
};

const main = (args: string[]) => {
  const [releasesPath, ...rest] = args;
  const options = new Map<string, string>();
  for (let index = 0; index < rest.length; index += 2) {
    const [name, value] = [rest[index]!, rest[index + 1]];
    if (
      !["--version", "--notes-file", "--release-folder", "--date"].includes(
        name,
      ) ||
      value === undefined
    )
      return usage();
    options.set(name, value);
  }
  const version = options.get("--version");
  const notesFile = options.get("--notes-file");
  const releaseFolder = options.get("--release-folder");
  if (!releasesPath || !version || !notesFile || !releaseFolder) return usage();
  try {
    const release = updateReleases({
      releasesPath,
      version,
      notes: readFileSync(notesFile, "utf8"),
      date: options.get("--date") ?? new Date().toISOString().slice(0, 10),
      releaseFolder,
    });
    console.log(
      `${releasesPath}: release ${release.version} of ${release.date}, ${release.files.length} files`,
    );
    return 0;
  } catch (error) {
    console.error(`error: ${(error as Error).message}`);
    return 1;
  }
};

const usage = () => {
  console.error(
    "usage: node scripts/update-releases.ts RELEASES_JSON --version X.Y.Z --notes-file NOTES --release-folder FOLDER [--date YYYY-MM-DD]",
  );
  return 2;
};

// Run, not imported, as its test imports `updateReleases`.
if (process.argv[1] === fileURLToPath(import.meta.url))
  process.exitCode = main(process.argv.slice(2));
