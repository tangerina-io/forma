/** One value an attribute can take, as its menu shows it. */
export type FilterOption = {
  /** Stable value written on the rows: a code, never the words people read. */
  value: string;
  /** Words shown in the menu and on the chip. */
  label: string;
};

/** An attribute the rows of a table can be filtered by, as `SearchPager` shows it. */
export type Filter = {
  /** Data key, written after `data-filter-` on each row. */
  key: string;
  /** Name of the attribute, such as Role, the same as its column header where it has one. */
  label: string;
  /** The values a row can have, in the order shown. */
  options: FilterOption[];
};

/** A filter and how one row's values are read, so the menu and the rows come from one place. */
export type RowFilter<Row> = Filter & {
  /** The row's values for this attribute: one, several (a row with two tags matches either), or none. */
  read: (row: Row) => string | readonly string[] | null;
};

const KEY = /^[a-z][a-z0-9-]*$/;
const VALUE = /^\S+$/;

/** Throws for a key or value that a data attribute or the space-separated value list could not hold. */
function checked<Row>(filter: RowFilter<Row>): RowFilter<Row> {
  if (!KEY.test(filter.key)) {
    throw new Error(
      `Filter key "${filter.key}" must be lowercase words joined by hyphens.`,
    );
  }
  for (const option of filter.options) {
    if (!VALUE.test(option.value)) {
      throw new Error(
        `Filter "${filter.key}" has the value "${option.value}", which must hold no spaces.`,
      );
    }
  }
  return filter;
}

/** A filter over a fixed set of codes, such as a TypeScript union, with each code's words from its label helper. */
export function choiceFilter<Row, Value extends string>(
  key: string,
  label: string,
  values: readonly Value[],
  labelOf: (value: Value) => string,
  read: (row: Row) => Value | readonly Value[] | null,
): RowFilter<Row> {
  return checked({
    key,
    label,
    options: values.map((value) => ({ value, label: labelOf(value) })),
    read,
  });
}

/** A yes-or-no filter, with the words the column uses for each answer, such as On and Off. */
export function booleanFilter<Row>(
  key: string,
  label: string,
  words: { yes: string; no: string },
  read: (row: Row) => boolean,
): RowFilter<Row> {
  return checked({
    key,
    label,
    options: [
      { value: "yes", label: words.yes },
      { value: "no", label: words.no },
    ],
    read: (row) => (read(row) ? "yes" : "no"),
  });
}

/**
 * A filter whose values come from the rows themselves, such as products or people stored in the database, listed
 * once each and sorted by their words.
 */
export function rowsFilter<Row>(
  key: string,
  label: string,
  rows: readonly Row[],
  read: (row: Row) => FilterOption | readonly FilterOption[] | null,
): RowFilter<Row> {
  const found = new Map<string, string>();
  for (const row of rows) {
    for (const option of [read(row) ?? []].flat())
      found.set(option.value, option.label);
  }
  const options = [...found]
    .map(([value, words]) => ({ value, label: words }))
    .sort((a, b) => a.label.localeCompare(b.label));
  return checked({
    key,
    label,
    options,
    read: (row) => [read(row) ?? []].flat().map((option) => option.value),
  });
}

/**
 * The filters worth offering for these rows: each keeps only the values that some rows have and others lack, and a
 * filter left with none is dropped. Choosing a value every row has, or none has, could only keep every row or none;
 * with several values to a row, every row can hold the same one.
 */
export function usefulFilters<Row>(
  filters: readonly RowFilter<Row>[],
  rows: readonly Row[],
): RowFilter<Row>[] {
  return filters.flatMap((filter) => {
    const holders = new Map<string, number>();
    for (const row of rows) {
      for (const value of new Set([filter.read(row) ?? []].flat())) {
        holders.set(value, (holders.get(value) ?? 0) + 1);
      }
    }
    const options = filter.options.filter((option) => {
      const held = holders.get(option.value) ?? 0;
      return held > 0 && held < rows.length;
    });
    return options.length === 0 ? [] : [{ ...filter, options }];
  });
}

/** The `data-filter-<key>` attributes of one row, its several values joined by spaces. */
export function filterAttributes<Row>(
  filters: readonly RowFilter<Row>[],
  row: Row,
): Record<string, string> {
  const attributes: Record<string, string> = {};
  for (const filter of filters) {
    const values = [filter.read(row) ?? []].flat();
    if (values.length > 0)
      attributes[`data-filter-${filter.key}`] = values.join(" ");
  }
  return attributes;
}
