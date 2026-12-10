import assert from "node:assert/strict";
import { test } from "node:test";
import { initials } from "./initials.ts";

test("a name gives the first letters of its first and last words", () => {
  assert.equal(initials("Ada Lovelace"), "AL");
  assert.equal(initials("ada maria lovelace"), "AL");
  assert.equal(initials("  Grace   Hopper  "), "GH");
});

test("a one-word name gives one letter", () => {
  assert.equal(initials("Grace"), "G");
  assert.equal(initials("élodie"), "É");
});

test("an empty name falls back to the email's first letter", () => {
  assert.equal(initials("", "someone@example.com"), "S");
  assert.equal(initials("   ", " zoe@example.com"), "Z");
  assert.equal(initials(null, "max@example.com"), "M");
  assert.equal(initials(undefined), "");
});

test("a letter outside the basic plane stays whole", () => {
  assert.equal(initials("𝒜da Byron"), "𝒜B");
});
