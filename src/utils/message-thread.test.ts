import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

test("a card's name and badge sit in a div, since a span may not hold the name's heading or the badge's div", () => {
  const thread = readFileSync(
    new URL("../components/content/MessageThread.astro", import.meta.url),
    "utf8",
  );
  assert.match(
    thread,
    /<div class="message-thread_identity">\s*<Tag[\s\S]*?<Eyebrow tag="span" variant="tag">[\s\S]*?<\/Eyebrow>\s*\)\}\s*<\/div>/,
  );
  assert.doesNotMatch(thread, /<span class="message-thread_identity">/);
});
