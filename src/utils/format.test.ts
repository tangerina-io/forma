import assert from "node:assert/strict";
import { test } from "node:test";
import { countOf, DATE_FORMATS, formatDay } from "./format.ts";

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

test("each date format writes the date its name says", () => {
  const date = new Date("2026-11-28T14:30:00.000Z");
  // Versions of the locale data put a plain or a narrow space before PM, so the test reads every space as one.
  const write = (format: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("en-US", { ...format, timeZone: "UTC" })
      .format(date)
      .replace(/\s/g, " ");
  assert.equal(write(DATE_FORMATS["long-date"]), "November 28, 2026");
  assert.equal(write(DATE_FORMATS["medium-date"]), "Nov 28, 2026");
  assert.equal(
    write(DATE_FORMATS["long-date-time"]),
    "November 28, 2026 at 2:30 PM UTC",
  );
  assert.equal(
    write(DATE_FORMATS["medium-date-time"]),
    "Nov 28, 2026, 2:30 PM UTC",
  );
});
