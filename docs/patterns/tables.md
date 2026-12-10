---
title: Tables
description: A frame for wide tables, and rows of data that fold into lines when there is little room.
order: 5
source: src/styles/patterns.css
---

`table-frame` puts a table in an outlined frame and scrolls it sideways when its columns outgrow the frame.
`data-table` holds one-line cells and folds each row into lines of text when the table is narrow. It reads its own
width, not the screen's, and sets its rows in the small text style; a `text-style-` class on the table changes it.

## Examples

### Data table

Only the name is the link: `data-table-link` in the lead cell, an [underlined link](/forma/foundations/links/#underlined-link)
in medium weight. A row its page names by number, such as an invoice whose lead is its customer, puts the link on that
number, in a cell before the lead. The row does not light under the pointer and ends in no arrow, so its other cells
stay free for actions and for text to select. When the row folds, the details go on a line of their own below the lead;
`data-table-first` keeps a cell on the lead's line, such as a status or a number before the lead. `data-table-dot` sets
a detail apart from the one before it with a dot. A detail that starts a line hides its dot, so every detail may carry
one.

<!-- render: _examples/tables/data-table.astro -->

<!-- code: _examples/tables/data-table.astro -->

### Medium lead and actions

`medium` beside `data-table-lead` sets the lead in medium weight, for a row with no link whose lead names it. Any row may
end in `data-table-actions`, whose `data-table-action` links or buttons are
[underlined links](/forma/foundations/links/#underlined-link). Several in one cell sit side by side in a
`data-table-action-list`, a form round a button included. When the row folds, they take a line of their own.

<!-- render: _examples/tables/data-table-medium-lead.astro -->

<!-- code: _examples/tables/data-table-medium-lead.astro -->
