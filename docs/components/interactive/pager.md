---
title: Pager
description: The buttons that step through the pages of a list, and its range.
order: 7
source: src/components/interactive/Pager.astro
---

```ts
import Pager from "@tangerina-io/forma/components/interactive/Pager.astro";
```

## Examples

### Range

The range says which items show and how many there are, beside the buttons that step back and on.

<!-- live-example: components/interactive/pager/range -->

```astro
---
import Pager from "@tangerina-io/forma/components/interactive/Pager.astro";
---

<Pager range="1–10 of 24 items" />
```

### Paged by a script

The pager draws its buttons; the page's script pages the list. It finds the buttons by `data-pager="previous"` and
`data-pager="next"`, writes the range into `.pager_range`, and turns a button off at the end. With `live`, a screen
reader reads the new range out.

<!-- live-example: components/interactive/pager/script -->

```astro
---
import Pager from "@tangerina-io/forma/components/interactive/Pager.astro";
import RichText from "@tangerina-io/forma/components/typography/RichText.astro";
---

<div class="flex-vertical-nowrap align-items-stretch gap-5" id="release-pages">
  <RichText anchors={false}>
    <ul>
      <li>Version 0.9: Glass preset</li>
      <li>Version 0.8: Bakes to disk</li>
      <li>Version 0.7: Maya plugin</li>
      <li>Version 0.6: Smooth skin</li>
      <li>Version 0.5: Fracture</li>
    </ul>
  </RichText>
  <Pager previousLabel="Newer releases" nextLabel="Older releases" live />
</div>

<script>
  const root = document.getElementById("release-pages");
  const items = [...(root?.querySelectorAll("li") ?? [])];
  const range = root?.querySelector(".pager_range");
  const previous = root?.querySelector<HTMLButtonElement>(
    '[data-pager="previous"]',
  );
  const next = root?.querySelector<HTMLButtonElement>('[data-pager="next"]');
  const size = 2;
  let start = 0;

  const show = () => {
    items.forEach((item, index) => {
      item.hidden = index < start || index >= start + size;
    });
    const end = Math.min(start + size, items.length);
    if (range)
      range.textContent = `${start + 1}–${end} of ${items.length} releases`;
    if (previous) previous.disabled = start === 0;
    if (next) next.disabled = end === items.length;
  };

  previous?.addEventListener("click", () => {
    start = Math.max(0, start - size);
    show();
  });
  next?.addEventListener("click", () => {
    start += size;
    show();
  });
  show();
</script>
```

## Guidelines

- Use a pager for a list too long for one page, such as a table of devices or invoices. For a list with a search field,
  use `SearchPager`, which brings its own pager and script.
- Write the range with an en dash and the item's name: "1–10 of 24 devices".

## Accessibility

- The buttons are "Previous page" and "Next page" to a screen reader. Change them with `previousLabel` and `nextLabel`
  when the list's name says more.
- Set `live` when nothing else on the page says that it paged, so a screen reader hears the new range.

View the properties of `Pager` in the [Components API Reference](/forma/api-references/components/interactive/#pager).
