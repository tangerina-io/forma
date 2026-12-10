import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { updateReleases } from "./update-releases.ts";

test("adds releases newest first, replaces one of the same version and writes the notes", (context) => {
  const folder = mkdtempSync(join(tmpdir(), "forma-releases-"));
  context.after(() => rmSync(folder, { recursive: true, force: true }));
  writeFileSync(join(folder, "docs.tar.gz"), "");
  const releasesPath = join(folder, "releases.json");
  const add = (version: string, notes: string) =>
    updateReleases({
      releasesPath,
      version,
      notes,
      date: "2026-12-05",
      releaseFolder: folder,
    });

  add("0.2.0", "First notes\r\n");
  add("0.10.0", "");
  add("0.2.0", "Second notes");

  const { releases } = JSON.parse(readFileSync(releasesPath, "utf8"));
  assert.deepEqual(
    releases.map((release: { version: string }) => release.version),
    ["0.10.0", "0.2.0"],
  );
  assert.deepEqual(releases[1], {
    version: "0.2.0",
    date: "2026-12-05",
    files: ["docs.tar.gz", "changelog.md"],
  });
  assert.equal(
    readFileSync(join(folder, "changelog.md"), "utf8"),
    "Second notes\n",
  );
});

test("refuses a version that is not MAJOR.MINOR.PATCH, a bad date and a missing docs bundle", (context) => {
  const folder = mkdtempSync(join(tmpdir(), "forma-releases-"));
  context.after(() => rmSync(folder, { recursive: true, force: true }));
  const options = {
    releasesPath: join(folder, "releases.json"),
    version: "1.0.0",
    notes: "",
    date: "2026-12-05",
    releaseFolder: folder,
  };
  assert.throws(() => updateReleases(options), /docs\.tar\.gz is missing/);
  writeFileSync(join(folder, "docs.tar.gz"), "");
  assert.throws(
    () => updateReleases({ ...options, version: "v1.0" }),
    /not a release version/,
  );
  assert.throws(
    () => updateReleases({ ...options, date: "05/12/2026" }),
    /not a date/,
  );
});
