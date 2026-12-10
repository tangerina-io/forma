import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import {
  THEME_SELECTORS,
  themeTokens,
  tokenGroups,
  utilityGroups,
} from "./tokens.ts";

const css = readFileSync(
  new URL("../src/styles/base.css", import.meta.url),
  "utf8",
);

test("groups every token of base.css under its heading", () => {
  const groups = tokenGroups(css);
  const block = css.slice(
    css.search(/^:root \{/m),
    css.indexOf("\n}", css.search(/^:root \{/m)),
  );
  const declared = [...block.matchAll(/^\s*(--[\w-]+)\s*:/gm)].map(
    (match) => match[1],
  );
  const grouped = groups.flatMap((group) =>
    group.tokens.map((token) => token.name),
  );
  assert.deepEqual(grouped, declared);
  const radius = groups.find((group) => group.heading === "Radius");
  assert.equal(radius?.tokens[0]?.name, "--radius-text");
  assert.match(radius?.tokens[0]?.description ?? "", /follows the text's size/);
});

test("reads a fluid size's range and ties its bounds to it", () => {
  const spacing = tokenGroups(css).find((group) => group.heading === "Spacing");
  const space = spacing?.tokens.find((token) => token.name === "--space-1");
  assert.deepEqual(space?.fluid, { min: 6, max: 8 });
  const bound = spacing?.tokens.find((token) => token.name === "--space-1-min");
  assert.equal(bound?.bounds, "--space-1");
});

test("the three themes set the same roles in the same runs", () => {
  const names = (selector: RegExp) =>
    themeTokens(css, selector).runs.map((run) => run.map(({ name }) => name));
  assert.deepEqual(names(THEME_SELECTORS.dark), names(THEME_SELECTORS.light));
  assert.deepEqual(names(THEME_SELECTORS.brand), names(THEME_SELECTORS.light));
});

test("lists the utility classes under their headings", () => {
  const utilities = readFileSync(
    new URL("../src/styles/utilities.css", import.meta.url),
    "utf8",
  );
  const gap = utilityGroups(utilities).find((group) => group.heading === "Gap");
  assert.ok(gap?.classes.includes("gap-4"));
});
