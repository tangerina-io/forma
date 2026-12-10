import assert from "node:assert/strict";
import { test } from "node:test";
import {
  booleanFilter,
  choiceFilter,
  filterAttributes,
  rowsFilter,
  usefulFilters,
} from "./table-filters.ts";

type Row = {
  role: "administrator" | "user";
  verified: boolean;
  product: { id: string; name: string } | null;
  tags: string[];
};

const rows: Row[] = [
  {
    role: "administrator",
    verified: true,
    product: { id: "7", name: "Compass" },
    tags: ["a", "b"],
  },
  { role: "user", verified: false, product: null, tags: [] },
  {
    role: "user",
    verified: true,
    product: { id: "3", name: "Atlas" },
    tags: ["b"],
  },
];

const role = choiceFilter<Row, Row["role"]>(
  "role",
  "Role",
  ["administrator", "user"],
  (value) => (value === "administrator" ? "Administrator" : "User"),
  (row) => row.role,
);

test("a fixed set of codes keeps its order and takes its words from the label helper", () => {
  assert.deepEqual(role.options, [
    { value: "administrator", label: "Administrator" },
    { value: "user", label: "User" },
  ]);
});

test("a yes-or-no filter writes yes or no and shows the column's own words", () => {
  const verified = booleanFilter<Row>(
    "email-confirmed",
    "Email confirmed",
    { yes: "Yes", no: "No" },
    (row) => row.verified,
  );
  assert.deepEqual(
    verified.options.map((option) => option.label),
    ["Yes", "No"],
  );
  assert.equal(verified.read(rows[1]), "no");
});

test("values from the rows are listed once each, sorted by their words", () => {
  const product = rowsFilter<Row>("product", "Product", rows, (row) =>
    row.product
      ? { value: row.product.id, label: row.product.name }
      : { value: "general", label: "General" },
  );
  assert.deepEqual(product.options, [
    { value: "3", label: "Atlas" },
    { value: "7", label: "Compass" },
    { value: "general", label: "General" },
  ]);
});

test("a row's several values are joined by spaces, and a row with none gets no attribute", () => {
  const tag = choiceFilter<Row, string>(
    "tag",
    "Tag",
    ["a", "b"],
    (value) => value.toUpperCase(),
    (row) => row.tags,
  );
  assert.deepEqual(filterAttributes([role, tag], rows[0]), {
    "data-filter-role": "administrator",
    "data-filter-tag": "a b",
  });
  assert.deepEqual(filterAttributes([role, tag], rows[1]), {
    "data-filter-role": "user",
  });
});

test("only values some row has are offered, and a filter left with one value is dropped", () => {
  const onlyUsers = rows.filter((row) => row.role === "user");
  assert.deepEqual(
    usefulFilters([role], rows).map((filter) => filter.options.length),
    [2],
  );
  assert.deepEqual(usefulFilters([role], onlyUsers), []);
});

test("with several values to a row, a value every row holds is not offered", () => {
  const tag = choiceFilter<Row, string>(
    "tag",
    "Tag",
    ["a", "b"],
    (value) => value.toUpperCase(),
    (row) => row.tags,
  );
  const tagged = rows.filter((row) => row.tags.length > 0);
  assert.deepEqual(
    usefulFilters([tag], tagged).map((filter) =>
      filter.options.map((option) => option.value),
    ),
    [["a"]],
  );
  assert.deepEqual(usefulFilters([tag], [rows[0]]), []);
});

test("a key or value a data attribute cannot hold is refused when the table is built", () => {
  assert.throws(
    () =>
      choiceFilter<Row, string>("Role", "Role", ["user"], String, () => null),
    /key "Role"/,
  );
  assert.throws(
    () =>
      choiceFilter<Row, string>(
        "role",
        "Role",
        ["two words"],
        String,
        () => null,
      ),
    /no spaces/,
  );
});
