import assert from "node:assert/strict";
import { test } from "node:test";
import { countOf, formatDay } from "./format.ts";

test("a count reads with its noun, singular for one", () => {
  assert.equal(countOf(0, "result", "results"), "0 results");
  assert.equal(countOf(1, "result", "results"), "1 result");
  assert.equal(countOf(1200, "result", "results"), "1,200 results");
});

test("a day is in UTC, with no space a line can break at", () => {
  assert.equal(formatDay("2026-11-02T12:00:00.000Z"), "Nov\u00a02,\u00a02026");
  assert.equal(
    formatDay("2026-11-02T23:59:59.000-05:00"),
    "Nov\u00a03,\u00a02026",
  );
});
