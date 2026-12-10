import assert from "node:assert/strict";
import { test } from "node:test";
import { carriesFiles, fileSize, guardPageDrops } from "./files.ts";

// The guard listens on the page once, so every test drags over the same page.
const page = new EventTarget();
Object.assign(globalThis, { window: page });
let first = 0;
let second = 0;

/** A drag event carrying `types`, as a browser sends it. */
function dragEvent(type: string, types: string[]): DragEvent {
  const event = new Event(type, { cancelable: true });
  Object.defineProperty(event, "dataTransfer", {
    value: { types, dropEffect: "move" },
  });
  return event as DragEvent;
}

test("a size under 1 KB is in bytes, one byte alone", () => {
  assert.equal(fileSize(0), "0 bytes");
  assert.equal(fileSize(1), "1 byte");
  assert.equal(fileSize(512), "512 bytes");
  assert.equal(fileSize(1023), "1,023 bytes");
});

test("a larger size is in binary units with at most one decimal", () => {
  assert.equal(fileSize(1536), "1.5 KB");
  assert.equal(fileSize(Math.round(1.4 * 1024 * 1024)), "1.4 MB");
  assert.equal(fileSize(10 * 1024 * 1024), "10 MB");
  assert.equal(fileSize(3 * 1024 ** 3), "3 GB");
  assert.equal(fileSize(2048 * 1024 ** 3), "2,048 GB");
});

test("only a drag of files carries files", () => {
  assert.ok(carriesFiles(dragEvent("dragover", ["Files"])));
  assert.ok(!carriesFiles(dragEvent("dragover", ["text/plain"])));
  assert.ok(!carriesFiles(new Event("dragover") as DragEvent));
});

test("files let go beside every drop area are refused, and each guard hears it", () => {
  guardPageDrops(() => (first += 1));
  guardPageDrops(() => (second += 1));

  const over = dragEvent("dragover", ["Files"]);
  page.dispatchEvent(over);
  assert.ok(over.defaultPrevented);
  assert.equal(over.dataTransfer?.dropEffect, "none");

  const drop = dragEvent("drop", ["Files"]);
  page.dispatchEvent(drop);
  assert.ok(drop.defaultPrevented);
  assert.deepEqual([first, second], [2, 2]);
});

test("text dragged on the page and files a drop area took are left alone", () => {
  const heard = [first, second];
  const text = dragEvent("dragover", ["text/plain"]);
  page.dispatchEvent(text);
  assert.ok(!text.defaultPrevented);

  const taken = dragEvent("dragover", ["Files"]);
  // A drop area under the pointer takes the drag before it reaches the page.
  taken.preventDefault();
  page.dispatchEvent(taken);
  assert.equal(taken.dataTransfer?.dropEffect, "move");
  assert.deepEqual([first, second], heard);
});
