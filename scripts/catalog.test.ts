import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { test } from "node:test";
import { CATEGORIES, COMPONENTS } from "./catalog.ts";

test("the catalog holds every component, in a known folder", () => {
  const root = new URL("../src/components/", import.meta.url);
  const files = readdirSync(root).flatMap((folder) =>
    readdirSync(new URL(`${folder}/`, root)).map(
      (file) => `${folder}/${file.replace(/\.astro$/, "")}`,
    ),
  );
  const listed = COMPONENTS.map((entry) => `${entry.folder}/${entry.name}`);
  assert.deepEqual([...listed].sort(), [...files].sort());
  const folders = new Set(CATEGORIES.map((category) => category.folder));
  assert.ok(COMPONENTS.every((entry) => folders.has(entry.folder)));
});
