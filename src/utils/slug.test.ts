import assert from "node:assert/strict";
import { test } from "node:test";
import { slug } from "./slug.ts";

test("a slug is the text's letters and digits, lowercased, with single dashes between words", () => {
  assert.equal(slug("Example App"), "example-app");
  assert.equal(slug("  Billing & Invoices!  "), "billing-invoices");
  assert.equal(slug("Plan 2, Team"), "plan-2-team");
  assert.equal(slug("---"), "");
});

test("by default an accented letter turns into a dash, so field names and anchors keep their old slugs", () => {
  assert.equal(slug("Café menu"), "caf-menu");
  assert.equal(slug("A".repeat(60)), "a".repeat(60));
});

test("foldAccents keeps an accented letter without its accent", () => {
  assert.equal(slug("Café Ünïcode", { foldAccents: true }), "cafe-unicode");
  assert.equal(slug("İstanbul", { foldAccents: true }), "istanbul");
});

test("maximumLength cuts the slug, then drops the dashes left at its end", () => {
  assert.equal(slug("Example app", { maximumLength: 8 }), "example");
  assert.equal(slug("Example app", { maximumLength: 9 }), "example-a");
  assert.equal(
    slug("Éxample projéct files", { foldAccents: true, maximumLength: 15 }),
    "example-project",
  );
});
