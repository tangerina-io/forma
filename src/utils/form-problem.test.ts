import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { problemAttributes } from "./form-problem.ts";

test("a field the problem is about is invalid and described by the form's problem notice", () => {
  const attributes = {
    "aria-invalid": "true",
    "aria-describedby": "new-project-problem",
  };
  assert.deepEqual(problemAttributes("new-project", true), attributes);
  assert.deepEqual(
    problemAttributes("new-project", "That name is taken."),
    attributes,
  );
});

test("any other field takes no attributes", () => {
  assert.deepEqual(problemAttributes("new-project", false), {});
  assert.deepEqual(problemAttributes("new-project", undefined), {});
  assert.deepEqual(problemAttributes("new-project", null), {});
  assert.deepEqual(problemAttributes("new-project", ""), {});
});

test("the notice it points at is the one Form draws", () => {
  const form = readFileSync(
    new URL("../components/form/Form.astro", import.meta.url),
    "utf8",
  );
  assert.match(form, /id=\{`\$\{name\}-problem`\}/);
});
