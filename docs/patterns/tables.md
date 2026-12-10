---
title: Tables
description: A frame for wide tables, and rows of data that fold into lines when there is little room.
order: 5
source: src/styles/patterns.css
---

`table-frame` puts a table in an outlined frame and scrolls it sideways when its columns outgrow the frame.
`data-table` holds one-line cells and folds each row into lines of text when the table is narrow. It reads its own
width, not the screen's.

## Examples

### Data table

Only the name is the link: `data-table-link` in the lead cell, an [underlined link](/forma/foundations/links/#underlined-link)
in medium weight. The row does not light under the pointer and ends in no arrow, so its other cells stay free for
actions and for text to select. `data-table-dot` sets a cell apart with a dot when the row folds.

<!-- live-example: patterns/data-table -->

```astro
<div class="data-table text-style-small">
  <table>
    <thead>
      <tr>
        <th>Device</th>
        <th>System</th>
        <th>Last refresh</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="data-table-lead">
          <a class="data-table-link" href="/patterns/tables"
            >Studio workstation</a
          >
        </td>
        <td class="data-table-dot">macOS on Apple silicon</td>
        <td class="data-table-dot" data-label="Last refresh">Dec 2, 2026</td>
      </tr>
      <tr>
        <td class="data-table-lead">
          <a class="data-table-link" href="/patterns/tables">Render node 04</a>
        </td>
        <td class="data-table-dot">Linux on x64</td>
        <td class="data-table-dot" data-label="Last refresh">Nov 28, 2026</td>
      </tr>
    </tbody>
  </table>
</div>
```

### Medium lead and actions

`medium` beside `data-table-lead` sets the lead in medium weight, for a row with no link whose lead names it. Any row may
end in `data-table-actions`, whose `data-table-action` links or buttons are
[underlined links](/forma/foundations/links/#underlined-link). When the row folds, they take a line of their own.

<!-- live-example: patterns/data-table-medium-lead -->

```astro
<div class="data-table text-style-small">
  <table>
    <thead>
      <tr>
        <th>Name</th>
        <th>Open cases</th>
        <th><span class="sr-only">Actions</span></th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="data-table-lead medium">Marina Costa</td>
        <td class="data-table-dot" data-label="Open cases">3</td>
        <td class="data-table-actions">
          <a class="data-table-action" href="/patterns/tables">Remove</a>
        </td>
      </tr>
      <tr>
        <td class="data-table-lead medium">Lucas Almeida</td>
        <td class="data-table-dot" data-label="Open cases">0</td>
        <td class="data-table-actions">
          <a class="data-table-action" href="/patterns/tables">Remove</a>
        </td>
      </tr>
    </tbody>
  </table>
</div>
```
