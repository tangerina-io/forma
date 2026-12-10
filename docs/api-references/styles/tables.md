---
title: "Tables"
description: "The classes of a frame for wide tables and of rows that fold into lines."
order: 11
source: "src/styles/patterns.css"
---

The table classes of `patterns.css`. `data-table` reads its own width, not the screen's.

**See also** [Guide: Tables](/forma/patterns/tables/)

## Table frame {#table-frame}

Puts a table in an outlined frame and scrolls it sideways when its columns outgrow the frame.

**Classes**

| Class         | Description                                                                  |
| ------------- | ---------------------------------------------------------------------------- |
| `table-frame` | A table in an outlined frame, scrolled sideways when its columns outgrow it. |

## Data table {#data-table}

One-line cells, each row folded into lines of text when the table is narrow. Only a row's name is its link, `data-table-link`, so the row's other cells stay free for actions and for text to select; a row may end in `data-table-actions`. `medium` beside `data-table-lead` sets the lead in medium weight, for a row with no link whose lead names it.

**Classes**

| Class                    | Description                                                                                                                                         |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `data-table`             | A table of one-line cells. When the table is narrow, each row folds into lines of text.                                                             |
| `data-table-link`        | The link that names its row, in the lead cell: underlined like any link an author writes, in medium weight. Only the name is the link, not the row. |
| `data-table-lead`        | The cell that leads the row.                                                                                                                        |
| `medium`                 | Beside `data-table-lead`, sets the lead in medium weight, for a row with no link whose lead names it.                                               |
| `data-table-first`       | A cell that stays on the lead's line when the row folds, such as a number or a status. The other cells go below it.                                 |
| `data-table-dot`         | Sets a cell apart with a dot when the row folds.                                                                                                    |
| `data-table-actions`     | The cell that ends the row, with its links or buttons.                                                                                              |
| `data-table-action`      | A link or button in a row, underlined like any link an author writes.                                                                               |
| `data-table-action-list` | Several links or buttons in one actions cell, side by side, a form round a button included.                                                         |
