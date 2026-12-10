---
title: "Typography"
description: "Headings, paragraphs, links, long text, code and keys."
order: 9
source: "src/components/typography"
---

Each entry gives the component's import, its properties, the attributes it passes on and its slots.

## Code {#code}

**Component** · `src/components/typography/Code.astro`

```ts
import Code from "@tangerina-io/forma/components/typography/Code.astro";

interface Props {
  render?: boolean;
  code?: string;
  variant?: "block" | "truncate" | "wrap" | "lines" | "inline";
  html?: string;
  language?: string;
  copyAriaLabel?: string;
  listAriaLabel?: string;
}
```

Code in a line of text, or a block with a Copy button and, when given, a header naming its language.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `code` (`string`): The code, exactly as the copy button copies it.
- `variant` (`"block"`, `"truncate"`, `"wrap"`, `"lines"` or `"inline"`): How the code shows, and what a line longer than the box does. A `block` shows code in its own box, and a long line scrolls sideways, for a code sample; `truncate` cuts a long line at the edge of the box with a soft fade, and Copy still copies all of it, for a long value nobody reads, such as a key; `wrap` goes on to the next line, breaking between words, or at any character in a value with no space, for a value people read or type; `lines` lists each line as an item, in two columns where two lines fit whole side by side, else one, such as backup codes; `inline` sets the code inside a line of text, with no Copy button. Default `"block"`.
- `html` (`string`): Highlighted markup shown in place of `code`, such as `highlight` of `utils/highlight.ts` gives. Copy copies its text. Not with `variant` `"lines"` or `"inline"`.
- `language` (`string`): Language named in a header over the code, such as `rust`, with Copy at its end. Without it there is no header, and Copy sits beside the first line of the code. Not with `variant` `"inline"`.
- `copyAriaLabel` (`string`): Accessible label of the copy button. Defaults to `Copy`. Not with `variant` `"inline"`.
- `listAriaLabel` (`string`): Accessible label of the list of lines, such as `Backup codes`. Only with `variant` `"lines"`.

**Attributes**

Any other attribute of `<div>` passes on to the element the component draws, and `class` takes utility classes.

**See also** [Guide: Code](/forma/components/typography/code/)

## Eyebrow {#eyebrow}

**Component** · `src/components/typography/Eyebrow.astro`

```ts
import Eyebrow from "@tangerina-io/forma/components/typography/Eyebrow.astro";

interface Props {
  render?: boolean;
  tag?: "span" | "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  variant?: "default" | "tag";
}
```

The short line over a heading that says where it sits.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `tag` (`"span"`, `"p"`, `"h1"`, `"h2"`, `"h3"`, `"h4"`, `"h5"` or `"h6"`): HTML element. `span` also makes the box around it a `span`, for a tag inside a line of text or a label. Default `"p"`.
- `variant` (`"default"` or `"tag"`): Eyebrow style. Default `"default"`.

**Attributes**

Any other attribute of `<div>` passes on to the element the component draws, and `class` takes utility classes.

**Slots**

It takes the default slot.

**See also** [Guide: Eyebrow](/forma/components/typography/eyebrow/)

## Heading {#heading}

**Component** · `src/components/typography/Heading.astro`

```ts
import Heading from "@tangerina-io/forma/components/typography/Heading.astro";

interface Props {
  render?: boolean;
  tag?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  variant?:
    | "inherit"
    | "display"
    | "h1"
    | "h2"
    | "h3"
    | "h4"
    | "h5"
    | "h6"
    | "large"
    | "main"
    | "small";
  maxWidth?: number;
  anchor?: string | false;
}
```

A heading at any level, in any of the type styles, with its link.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `tag` (`"h1"`, `"h2"`, `"h3"`, `"h4"`, `"h5"` or `"h6"`): Heading level. Default `"h2"`.
- `variant` (`"inherit"`, `"display"`, `"h1"`, `"h2"`, `"h3"`, `"h4"`, `"h5"`, `"h6"`, `"large"`, `"main"` or `"small"`): Type style. Default: the value of `tag`.
- `maxWidth` (`number`): Maximum line length in characters. A whole number, at least `1`.
- `anchor` (`string` or `false`): The link shown beside the heading on hover. An h2 links to itself, by `id` or else an id from its text; a string links to that id elsewhere, such as its section's; `false` shows none.

**Attributes**

Any other attribute of `<div>` passes on to the element the component draws, and `class` takes utility classes.

**Slots**

It takes the default slot.

**See also** [Guide: Heading](/forma/components/typography/heading/) · [Styles: Headings and text](/forma/api-references/styles/text/#headings-and-text)

## Key {#key}

**Component** · `src/components/typography/Key.astro`

```ts
import Key from "@tangerina-io/forma/components/typography/Key.astro";

interface Props {
  render?: boolean;
  variant?: "default" | "subtle";
}
```

A key to press, or a combination with a box for each key.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `variant` (`"default"` or `"subtle"`): Key style. Default `"default"`.

**Attributes**

Any other attribute of `<kbd>` passes on to the element the component draws, and `class` takes utility classes.

**Slots**

It takes the default slot.

**See also** [Guide: Key](/forma/components/typography/key/) · [Styles: Keys](/forma/api-references/styles/text/#keys)

## Paragraph {#paragraph}

**Component** · `src/components/typography/Paragraph.astro`

```ts
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";

interface Props {
  render?: boolean;
  tag?: "p" | "span" | "div";
  variant?:
    | "inherit"
    | "display"
    | "h1"
    | "h2"
    | "h3"
    | "h4"
    | "h5"
    | "h6"
    | "large"
    | "main"
    | "small";
  maxWidth?: number;
}
```

A paragraph in one of the type styles.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `tag` (`"p"`, `"span"` or `"div"`): HTML element. Default `"p"`.
- `variant` (`"inherit"`, `"display"`, `"h1"`, `"h2"`, `"h3"`, `"h4"`, `"h5"`, `"h6"`, `"large"`, `"main"` or `"small"`): Type style. Default `"inherit"`.
- `maxWidth` (`number`): Maximum line length in characters. A whole number, at least `1`.

**Attributes**

Any other attribute of `<p>` passes on to the element the component draws, and `class` takes utility classes.

**Slots**

It takes the default slot.

**See also** [Guide: Paragraph](/forma/components/typography/paragraph/) · [Styles: Headings and text](/forma/api-references/styles/text/#headings-and-text)

## RichText {#richtext}

**Component** · `src/components/typography/RichText.astro`

```ts
import RichText from "@tangerina-io/forma/components/typography/RichText.astro";

interface Props {
  render?: boolean;
  variant?:
    | "inherit"
    | "display"
    | "h1"
    | "h2"
    | "h3"
    | "h4"
    | "h5"
    | "h6"
    | "large"
    | "main"
    | "small";
  maxWidth?: number;
  anchors?: boolean;
  document?: boolean;
}
```

Written HTML, such as a guide or legal terms, in the page's styles.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `variant` (`"inherit"`, `"display"`, `"h1"`, `"h2"`, `"h3"`, `"h4"`, `"h5"`, `"h6"`, `"large"`, `"main"` or `"small"`): Type style. Default `"inherit"`.
- `maxWidth` (`number`): Maximum line length in characters. A whole number, at least `1`.
- `anchors` (`boolean`): Set to `false` for HTML whose headings bring their own links. Otherwise each h2 and h3 gets an id and a link. Default `true`.
- `document` (`boolean`): Set the scale and spacing of a long document, such as a guide or legal terms: smaller headings, more room. Default `false`.

**Attributes**

Any other attribute of `<div>` passes on to the element the component draws, and `class` takes utility classes.

**Slots**

It takes the default slot.

**See also** [Guide: RichText](/forma/components/typography/rich-text/) · [Styles: Headings and text](/forma/api-references/styles/text/#headings-and-text)

## TextLink {#textlink}

**Component** · `src/components/typography/TextLink.astro`

```ts
import TextLink from "@tangerina-io/forma/components/typography/TextLink.astro";

interface Props {
  render?: boolean;
  element?: "link" | "button";
  href?: string;
  type?: "button" | "submit";
}
```

An underlined link, in a sentence or on its own.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `element` (`"link"` or `"button"`): Rendered element. Default `"link"`.
- `href` (`string`): Link destination. An email address or another domain shows an arrow. Only with `element` `"link"`. Default `""`.
- `type` (`"button"` or `"submit"`): Native button type. Only with `element` `"button"`. Default `"submit"`.

**Attributes**

Any other attribute of `<a>` or `<button>` passes on to the element the component draws, and `class` takes utility classes.

**Slots**

It takes the default slot.

**See also** [Guide: TextLink](/forma/components/typography/text-link/) · [Styles: Underlined link](/forma/api-references/styles/links/#underlined-link)
