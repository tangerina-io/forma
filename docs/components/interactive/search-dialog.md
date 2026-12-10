---
title: SearchDialog
description: A search field that opens in a box over the page, with its results.
order: 8
source: src/components/interactive/SearchDialog.astro
---

```ts
import SearchDialog from "@tangerina-io/forma/components/interactive/SearchDialog.astro";
```

## Examples

### Compact

The default trigger fits a nav bar. `scope` shows what the search keeps to, such as a product's version, as a chip in
the field that the reader can remove.

<!-- live-example: components/interactive/search-dialog/compact -->

```astro
---
import SearchDialog from "@tangerina-io/forma/components/interactive/SearchDialog.astro";
---

<div class="flex-horizontal-nowrap justify-content-end">
  <SearchDialog href="/components" scope="Deformable v0.9" />
</div>
```

### Large, with an action

The `large` trigger leads a page. `action` adds a row above the results that takes the words elsewhere, such as Ask, to
`actionHref` with the words as `q`.

<!-- live-example: components/interactive/search-dialog/large -->

```astro
---
import SearchDialog from "@tangerina-io/forma/components/interactive/SearchDialog.astro";
import message from "@tangerina-io/forma/assets/icons/message-circle.svg";
---

<SearchDialog
  href="/components"
  label="Search or ask"
  action="Ask"
  actionHref="/get-started"
  actionIcon={message}
  variant="large"
/>
```

### Icon only

The `icon-only` trigger is a search button for a phone's top bar. Its `label` is its accessible name.

<!-- live-example: components/interactive/search-dialog/icon-only -->

```astro
---
import SearchDialog from "@tangerina-io/forma/components/interactive/SearchDialog.astro";
---

<div class="flex-horizontal-nowrap justify-content-end">
  <SearchDialog
    href="/components"
    label="Search components"
    variant="icon-only"
  />
</div>
```

### Answering a search

The dialog has no search engine of its own. For each search it sends `SEARCH_EVENT` from `utils/search-dialog.ts` on its
root; the page's script answers through `respond` with the results to list. Try "card" or "color".

<!-- live-example: components/interactive/search-dialog/results -->

```astro
---
import SearchDialog from "@tangerina-io/forma/components/interactive/SearchDialog.astro";
---

<SearchDialog
  id="component-search"
  href="/components"
  label="Search components"
  variant="large"
  maxLength={100}
/>

<script>
  import {
    SEARCH_EVENT,
    type SearchRequest,
  } from "@tangerina-io/forma/utils/search-dialog.ts";
  import type { Result } from "@tangerina-io/forma/utils/result-list.ts";

  const pages: Result[] = [
    {
      href: "/components/interactive/button",
      place: ["Components", "Interactive"],
      title: ["Button"],
      excerpt: "A button or a link drawn as one.",
    },
    {
      href: "/components/form/input",
      place: ["Components", "Form"],
      title: ["Input"],
      excerpt: "A one-line field with its label.",
    },
    {
      href: "/components/item/card",
      place: ["Components", "Item"],
      title: ["Card"],
      excerpt: "A box of words, a picture or an icon, and a link.",
    },
    {
      href: "/foundations/color",
      place: ["Foundations"],
      title: ["Color"],
      excerpt: "The colors of each theme, as tokens.",
    },
    {
      href: "/icons",
      place: ["Foundations"],
      title: ["Icons"],
      excerpt: "Every icon the package ships.",
    },
  ];

  document
    .getElementById("component-search")
    ?.addEventListener(SEARCH_EVENT, (event) => {
      const { query, respond } = (event as CustomEvent<SearchRequest>).detail;
      const words = query.toLowerCase();
      const results = pages.filter((page) =>
        page.title.join(" ").toLowerCase().includes(words),
      );
      respond({
        found: Promise.resolve({
          results,
          total: results.length,
          status: results.length === 0 ? `No pages match “${query}”.` : "",
        }),
      });
    });
</script>
```

## Guidelines

- One search box per site, in the nav, and a `large` one where a page leads with search. For a search inside one list,
  use `SearchPager`.
- `href` is the page that lists every result. Enter in the field and the "View all results" link open it with the words
  as `q`.
- Change the scope from a script with `showScope`, and search again with `searchAgain`, both from
  `utils/search-dialog.ts`.

## Behavior

- Command K on a Mac, Control K elsewhere, opens the first search box the page shows. The trigger shows the keys of the
  reader's own system.
- A newer search cancels the one before through its `signal`, so results that land late are dropped. A dialog nobody
  answers shows only its action row.
- Escape closes the box at once, even with words in the field. Backspace at the start of the field removes the scope
  chip; a listener that calls `preventDefault()` on `SCOPE_REMOVE_EVENT` keeps it.
- A link opened in place, such as a heading on the same page, closes the box.

## Accessibility

- The trigger says it opens a dialog and names its keys. The box is a `Modal`, so focus stays inside it.
- The Up and Down arrow keys move from the field through the action row, the results and the link to every result.
- A screen reader hears the status once the results show, and the scope as the field's description.

View the properties of `SearchDialog` in the [Components API Reference](/forma/api-references/components/interactive/#searchdialog).
