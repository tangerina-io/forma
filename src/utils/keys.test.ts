import assert from "node:assert/strict";
import { test } from "node:test";
import { comboKeys, comboMarkup } from "./keys.ts";

test("a combination gives each of its keys", () => {
  assert.deepEqual(comboKeys("Alt+Shift+V"), ["Alt", "Shift", "V"]);
  assert.deepEqual(comboKeys("Ctrl + K"), ["Ctrl", "K"]);
});

test("a key with no `+` is one key", () => {
  assert.deepEqual(comboKeys("Esc"), ["Esc"]);
  assert.deepEqual(comboKeys("⌘K"), ["⌘K"]);
  assert.deepEqual(comboKeys("Page Up"), ["Page Up"]);
});

test("a `+` with nothing on one side is the `+` key", () => {
  assert.deepEqual(comboKeys("+"), ["+"]);
  assert.deepEqual(comboKeys("Ctrl++"), ["Ctrl", "+"]);
  assert.deepEqual(comboKeys("++Ctrl"), ["+", "Ctrl"]);
  assert.deepEqual(comboKeys("Ctrl+Shift++"), ["Ctrl", "Shift", "+"]);
  assert.deepEqual(comboKeys("Ctrl++Shift"), ["Ctrl", "+", "Shift"]);
});

test("a `+` inside a tag stays in its key", () => {
  assert.deepEqual(comboKeys('<span title="a+b">Ctrl</span>+K'), [
    '<span title="a+b">Ctrl</span>',
    "K",
  ]);
  assert.deepEqual(comboKeys("Ctrl+&lt;"), ["Ctrl", "&lt;"]);
});

test("an empty text gives no key", () => {
  assert.deepEqual(comboKeys(""), []);
  assert.deepEqual(comboKeys("  "), []);
});

test("a combination's markup gives each key a box, with the `+` beside it", () => {
  assert.equal(
    comboMarkup(["Ctrl", "K"]),
    '<span><kbd class="key">Ctrl</kbd>+</span><span><kbd class="key">K</kbd></span>',
  );
  assert.equal(
    comboMarkup(["Ctrl", "+"], "subtle"),
    '<span><kbd class="key subtle">Ctrl</kbd>+</span><span><kbd class="key subtle">+</kbd></span>',
  );
});
