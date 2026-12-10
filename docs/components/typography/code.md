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

A block shows the code in its own box with a Copy button. The `language` decides the header: with a language, a header
over the code names it, with Copy at its end; without one, there is no header, and Copy sits beside the first line of
the code, however many lines follow. A line longer than the box scrolls sideways.

<!-- live-example: components/typography/code/block -->

```astro
---
import Code from "@tangerina-io/forma/components/typography/Code.astro";
import { highlight } from "@tangerina-io/forma/utils/highlight.ts";

const install = "cargo add deformable";
const importLine =
  'import Code from "@tangerina-io/forma/components/typography/Code.astro";';
const steps =
  "cargo new scene\ncd scene\ncargo add deformable\ncargo run --release";
---

<div class="flex-vertical-nowrap align-items-stretch gap-5">
  <Code
    code={install}
    language="shell"
    html={await highlight(install, "shell")}
  />
  <Code
    code={importLine}
    language="ts"
    html={await highlight(importLine, "ts")}
  />
  <Code code={steps} />
</div>
```

### Highlighted markup

`html` shows a highlighter's markup in place of `code`. `highlight` of `utils/highlight.ts` colors the code with Shiki
when the page builds, in the light and the dark theme, and the block shows the colors of its theme. A site needs `shiki`
installed for it. Copy still copies the plain text.

<!-- live-example: components/typography/code/highlighted -->

```astro
---
import Code from "@tangerina-io/forma/components/typography/Code.astro";
import { highlight } from "@tangerina-io/forma/utils/highlight.ts";

const code = "let scene = Scene::new();";
---

<Code language="rust" code={code} html={await highlight(code, "rust")} />
```

### Truncated lines

The `truncate` variant stops a long line at the edge of the box, with no scrollbar, for a long value nobody reads, such
as a key thousands of characters long. The edge fades while text is cut there, and a value that fits shows whole. Copy
copies the whole value, a screen reader reads all of it, and a printed page wraps it.

<!-- live-example: components/typography/code/truncate -->

```astro
---
import Code from "@tangerina-io/forma/components/typography/Code.astro";

// A made-up key as long as a real one: 3,968 hexadecimal digits.
let seed = 7;
const key = Array.from({ length: 3968 }, () => {
  seed = (seed * 16807) % 2147483647;
  return (seed % 16).toString(16);
}).join("");
---

<div class="flex-vertical-nowrap align-items-stretch gap-5">
  <Code variant="truncate" code={key} copyAriaLabel="Copy public key" />
  <Code variant="truncate" code="1" copyAriaLabel="Copy product ID" />
</div>
```

### Wrapped lines

The `wrap` variant takes a long line on to the next one, for a value people read or type, such as a command or an ID. A
command breaks between its words, and a value with no space breaks at any character, so it fills every line.

<!-- live-example: components/typography/code/wrap -->

```astro
---
import Code from "@tangerina-io/forma/components/typography/Code.astro";
---

<div class="flex-vertical-nowrap align-items-stretch gap-5">
  <Code
    variant="wrap"
    code="python3 -m http.server 8000 --directory /path/to/releases   # holds releases.json and the v<version> folders"
  />
  <Code
    variant="wrap"
    code="app-9f3c27d1b84e6a05c2f7e91d3b6a48c0e5d17f2a96b3c8e04d71a5f9c2e6b38d"
    copyAriaLabel="Copy client ID"
  />
</div>
```

### Lines

The `lines` variant lists each line as an item, for values read one by one, such as backup codes. It shows two columns
while two lines fit whole side by side, and one on a narrow screen. Copy copies them all, one per line.

<!-- live-example: components/typography/code/lines -->

```astro
---
import Code from "@tangerina-io/forma/components/typography/Code.astro";
---

<Code
  variant="lines"
  code={"7Kp2Q-xW9mR\nb4Tn8-Hc3Zv\nQe6Ys-1LfJd\nm5Ga7-Ur2Np\nT8wDc-4HqLs\nZr3Xe-9VkBy"}
  listAriaLabel="Backup codes"
  copyAriaLabel="Copy the backup codes"
/>
```

### Inline

The `inline` variant sets a name or a short command inside a line of text, with a thin border on the page background and
no Copy button.

<!-- live-example: components/typography/code/inline -->

```astro
---
import Code from "@tangerina-io/forma/components/typography/Code.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
---

<Paragraph>
  Run <Code variant="inline" code="pip install deformable" />, then import
  <Code variant="inline" code="deformable" /> in your script.
</Paragraph>
```

## Guidelines

- Use a block for code a reader runs or copies, and `inline` for a name in a sentence: a property, a file, a command.
- Give a `language` to a code sample, so its header names it. Leave it off for a value, such as a key or a code, which
  then has no header.
- Pick the variant by what a long line should do: `block` for a code sample, which scrolls; `truncate` for a long value
  nobody reads, such as a public key; `wrap` for a value people read or type, such as a command or a redirect URI;
  `lines` for a list of codes.
- Write the code exactly as it should be copied: `code` is what Copy puts on the clipboard.
- Do not use a block for a single word or for text that is not code; a sentence keeps it inline.

## Behavior and accessibility

- The Copy button shows only where the browser has a clipboard. Its label turns to "Copied" with a check, or names the
  shortcut once the code is selected where copying is refused; a screen reader hears the change.
- One listener on the page serves every block, so a block a script adds later, such as an answer's, copies too. HTML
  that draws its own blocks, such as rendered Markdown, takes the same bar from `codeBar` in `utils/code.ts`, with a
  `Code` of `render={false}` on the page.
- `copyAriaLabel` names the button when "Copy" says too little, and `listAriaLabel` names a list of lines.

View the properties of `Code` in the [Components API Reference](/forma/api-references/components/typography/#code).
