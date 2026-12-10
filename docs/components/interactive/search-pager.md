---
title: SearchPager
description: A search field over a list, which filters and pages it.
order: 9
source: src/components/interactive/SearchPager.astro
---

```ts
import SearchPager from "@tangerina-io/forma/components/interactive/SearchPager.astro";
```

## Examples

### Search and pages

A field over a table that keeps the rows whose `data-search` holds the words, and a pager that shows `pageSize` of them
at a time. When nothing matches, an empty state says so, from `emptyHeading` and `emptyText`.

<!-- live-example: components/interactive/search-pager/search -->

```astro
---
import SearchPager from "@tangerina-io/forma/components/interactive/SearchPager.astro";

const licenses = [
  { name: "Standalone, yearly", renews: "Nov 28, 2027" },
  { name: "Standalone, monthly", renews: "Dec 28, 2026" },
  { name: "Application, Studio", renews: "Mar 3, 2027" },
  { name: "Free", renews: "Never" },
  { name: "Application, Render farm", renews: "Jun 14, 2027" },
];
---

<SearchPager
  label="Find a license"
  emptyHeading="No licenses match"
  emptyText="Try another name."
  pageSize={2}
>
  <div class="data-table">
    <table class="text-style-small">
      <thead>
        <tr>
          <th scope="col">License</th>
          <th scope="col">Renews</th>
        </tr>
      </thead>
      <tbody>
        {
          licenses.map((license) => (
            <tr data-search={license.name.toLowerCase()}>
              <td class="data-table-lead">{license.name}</td>
              <td class="data-table-dot">{license.renews}</td>
            </tr>
          ))
        }
      </tbody>
    </table>
  </div>
</SearchPager>
```

### With filters

`filters` adds a Filter button. Each filter the reader picks becomes a chip with a menu of values. Build the filters and
each row's `data-filter-` attributes from one place with `choiceFilter`, `usefulFilters` and `filterAttributes` from
`utils/table-filters.ts`.

<!-- live-example: components/interactive/search-pager/filters -->

```astro
---
import SearchPager from "@tangerina-io/forma/components/interactive/SearchPager.astro";
import {
  choiceFilter,
  filterAttributes,
  usefulFilters,
} from "@tangerina-io/forma/utils/table-filters.ts";

const SYSTEMS = ["macos", "linux", "windows"] as const;
type System = (typeof SYSTEMS)[number];
const systemName = (system: System) =>
  ({ macos: "macOS", linux: "Linux", windows: "Windows" })[system];

const devices: { name: string; system: System }[] = [
  { name: "Studio workstation", system: "macos" },
  { name: "Render node 04", system: "linux" },
  { name: "Render node 05", system: "linux" },
  { name: "Edit suite", system: "windows" },
  { name: "Travel laptop", system: "macos" },
];

const filters = usefulFilters(
  [
    choiceFilter<(typeof devices)[number], System>(
      "system",
      "System",
      SYSTEMS,
      systemName,
      (device) => device.system,
    ),
  ],
  devices,
);
---

<SearchPager
  label="Find a device"
  emptyHeading="No devices match"
  emptyText="Try another name or system."
  filters={filters}
  pageSize={3}
>
  <div class="data-table">
    <table class="text-style-small">
      <thead>
        <tr>
          <th scope="col">Device</th>
          <th scope="col">System</th>
        </tr>
      </thead>
      <tbody>
        {
          devices.map((device) => (
            <tr
              data-search={`${device.name} ${systemName(device.system)}`.toLowerCase()}
              {...filterAttributes(filters, device)}
            >
              <td class="data-table-lead">{device.name}</td>
              <td class="data-table-dot">{systemName(device.system)}</td>
            </tr>
          ))
        }
      </tbody>
    </table>
  </div>
</SearchPager>
```

## Guidelines

- Use a search pager for a list a reader looks through for one item, such as devices or members. For a short list, show
  it whole.
- Write each row's `data-search` in lowercase, with every word a reader may search for, including values shown in other
  words.
- Offer only filters that split the rows: `usefulFilters` drops values every row has, or none has.

## Behavior

- With nothing to find or page through, the field and the pager stay hidden, so a short list shows alone.
- Chips show in the order the reader added them. A chip with no value yet hides no row. A filter menu opens under its
  button, and moves left as far as the table's edges allow, so it stays on screen.

## Accessibility

- `label` names the field for a screen reader; the field's label is hidden, as its place says what it is.
- The pager reads the new range out as the reader pages or searches, and the empty state is a status that a screen
  reader reads when it shows.
- The filter menus are menus to a screen reader, and each value says whether it is picked.

View the properties of `SearchPager` in the [Components API Reference](/forma/api-references/components/interactive/#searchpager).
