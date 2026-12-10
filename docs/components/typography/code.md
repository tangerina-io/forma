---
title: Code
description: Code in a line of text, or a block with a Copy button and, when given, a header naming its language.
order: 1
source: src/components/typography/Code.astro
---

```ts
import Code from "@tangerina-io/forma/components/typography/Code.astro";
```

## Examples

### Blocks

A block shows the code in its own box with a Copy button. With a `language`, a header over the code names it, with Copy
at its end; without one, Copy sits beside the first line. A line longer than the box scrolls sideways.

<!-- render: _examples/code/block.astro -->

<!-- code: _examples/code/block.astro -->

### Highlighted markup

`html` shows a highlighter's markup in place of `code`. `highlight` of `utils/highlight.ts` colors the code with Shiki
when the page builds, in the light and the dark theme, and the block shows the colors of its theme. A site needs `shiki`
installed for it. Copy still copies the plain text.

<!-- render: _examples/code/highlighted.astro -->

<!-- code: _examples/code/highlighted.astro -->

### Truncated lines

The `truncate` variant stops a long line at the edge of the box, with no scrollbar, for a long value nobody reads, such
as a key thousands of characters long. The edge fades while text is cut there, and a value that fits shows whole. Copy
copies the whole value, a screen reader reads all of it, and a printed page wraps it.

<!-- render: _examples/code/truncate.astro -->

<!-- code: _examples/code/truncate.astro -->

### Wrapped lines

The `wrap` variant takes a long line on to the next one, for a value people read or type, such as a command or an ID. A
command breaks between its words, and a value with no space breaks at any character, so it fills every line.

<!-- render: _examples/code/wrap.astro -->

<!-- code: _examples/code/wrap.astro -->

### Lines

The `lines` variant lists each line as an item, for values read one by one, such as backup codes. It shows two columns
while two lines fit whole side by side, and one on a narrow screen. Copy copies them all, one per line.

<!-- render: _examples/code/lines.astro -->

<!-- code: _examples/code/lines.astro -->

### Inline

The `inline` variant sets a name or a short command inside a line of text, with a thin border on the page background and
no Copy button.

<!-- render: _examples/code/inline.astro -->

<!-- code: _examples/code/inline.astro -->

## Guidelines

- Use a block for code a reader runs or copies, and `inline` for a name in a sentence: a property, a file, a command.
  Text that is not code takes neither.
- Give a `language` to a code sample, so its header names it. Leave it off for a value, such as a key or a code.
- Write the code exactly as it should be copied: `code` is what Copy puts on the clipboard.

## Behavior and accessibility

- The Copy button shows only where the browser has a clipboard. Its label turns to "Copied" with a check, or names the
  shortcut once the code is selected where copying is refused; a screen reader hears the change.
- One listener on the page serves every block, so a block a script adds later, such as an answer's, copies too. HTML
  that draws its own blocks, such as rendered Markdown, takes the same bar from `codeBar` in `utils/code.ts`, with a
  `Code` of `render={false}` on the page.
- `copyAriaLabel` names the button when "Copy" says too little, and `listAriaLabel` names a list of lines.

View the properties of `Code` in the [Components API Reference](/forma/api-references/components/typography/#code).
