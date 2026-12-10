---
title: "Content"
description: "Blocks that carry a page's words: notices, lists, trails and calls to action."
order: 2
source: "src/components/content"
---

Each entry gives the component's import, its properties, the attributes it passes on and its slots.

## Breadcrumbs {#breadcrumbs}

**Component** · `src/components/content/Breadcrumbs.astro`

```ts
import Breadcrumbs from "@tangerina-io/forma/components/content/Breadcrumbs.astro";

interface Props {
  render?: boolean;
  items: { label: string; href?: string }[];
}
```

The trail of pages above the one shown, each a link back up.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `items` (`{ label: string; href?: string }[]`): The trail from the top page down. The last item is the current page and takes no `href`.

**Attributes**

Any other attribute of `<nav>` passes on to the element the component draws, and `class` takes utility classes.

**See also** [Guide: Breadcrumbs](/forma/components/content/breadcrumbs/) · [Styles: Faded link](/forma/api-references/styles/links/#faded-link)

## CallToAction {#calltoaction}

**Component** · `src/components/content/CallToAction.astro`

```ts
import CallToAction from "@tangerina-io/forma/components/content/CallToAction.astro";

interface Props {
  render?: boolean;
  heading?: string;
  text?: string;
  theme?: "inherit" | "light" | "dark" | "brand" | "invert";
}
```

A band that closes a page with a title, a line of text and its buttons.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `heading` (`string`): Band title. Supports inline markup.
- `text` (`string`): Body text. Supports inline markup.
- `theme` (`"inherit"`, `"light"`, `"dark"`, `"brand"` or `"invert"`): Color theme of element and its children. `inherit` fills the band like a card in the theme around it. Default `"brand"`.

**Attributes**

Any other attribute of `<div>` passes on to the element the component draws, and `class` takes utility classes.

**Slots**

It takes the default slot.

**See also** [Guide: CallToAction](/forma/components/content/call-to-action/) · [Styles: Filled, brand and outlined](/forma/api-references/styles/surfaces/#filled-brand-and-outlined)

## DetailList {#detaillist}

**Component** · `src/components/content/DetailList.astro`

```ts
import DetailList from "@tangerina-io/forma/components/content/DetailList.astro";

interface Props {
  render?: boolean;
}
```

A list of terms and their values, such as an invoice's details.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.

**Attributes**

Any other attribute of `<dl>` passes on to the element the component draws, and `class` takes utility classes.

**Slots**

It takes the default slot.

**See also** [Guide: DetailList](/forma/components/content/detail-list/)

## DetailListItem {#detaillistitem}

**Component** · `src/components/content/DetailListItem.astro`

```ts
import DetailListItem from "@tangerina-io/forma/components/content/DetailListItem.astro";

interface Props {
  render?: boolean;
  term?: string;
  multiline?: boolean;
}
```

One term and its value in a DetailList.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `term` (`string`): Name of the value.
- `multiline` (`boolean`): Keep the line breaks typed into the value. Default `false`.

**Attributes**

Any other attribute of `<div>` passes on to the element the component draws, and `class` takes utility classes.

**Slots**

It takes the default slot.

**See also** [Guide: DetailListItem](/forma/components/content/detail-list-item/)

## EmptyState {#emptystate}

**Component** · `src/components/content/EmptyState.astro`

```ts
import EmptyState from "@tangerina-io/forma/components/content/EmptyState.astro";

interface Props {
  render?: boolean;
  heading?: string;
  text?: string;
  icon?: SvgComponent;
  headingTag?: "h2" | "h3" | "h4" | "h5" | "h6";
}
```

The message a list or a page shows when it holds nothing yet, with what to do next.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `heading` (`string`): What is empty, as a short title.
- `text` (`string`): What to do about it.
- `icon` (`SvgComponent`): Imported SVG shown above the title. Omit to hide the icon.
- `headingTag` (`"h2"`, `"h3"`, `"h4"`, `"h5"` or `"h6"`): Heading level. Default `"h3"`.

**Attributes**

Any other attribute of `<div>` passes on to the element the component draws, and `class` takes utility classes.

**See also** [Guide: EmptyState](/forma/components/content/empty-state/) · [Styles: Filled, brand and outlined](/forma/api-references/styles/surfaces/#filled-brand-and-outlined)

## FileList {#filelist}

**Component** · `src/components/content/FileList.astro`

```ts
import FileList from "@tangerina-io/forma/components/content/FileList.astro";

interface Props {
  render?: boolean;
  items?: FileItem[];
  icon?: SvgComponent;
  variant?: "default" | "compact";
}
```

A list of files, each a row with its icon, name and size.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `items` (`FileItem[]`): Rows drawn with the page. A script fills an empty list with `fileItem` from `utils/file-list.ts`. Default `[]`.
- `icon` (`SvgComponent`): Imported SVG before each name. Default `file`.
- `variant` (`"default"` or `"compact"`): List spacing. `default` sets rows apart; `compact` sets them close, for a short list under other text. Default `"default"`.

**Attributes**

Any other attribute of `<ul>` passes on to the element the component draws, and `class` takes utility classes.

**See also** [Guide: FileList](/forma/components/content/file-list/) · [Styles: Underlined link](/forma/api-references/styles/links/#underlined-link)

## MessageThread {#messagethread}

**Component** · `src/components/content/MessageThread.astro`

```ts
import MessageThread from "@tangerina-io/forma/components/content/MessageThread.astro";

interface Props {
  render?: boolean;
  messages?: ThreadMessage[] | ChatMessage[];
  variant?: "default" | "chat";
  headingTag?: "h3" | "h4" | "h5" | "h6";
  emptyText?: string;
  filesLabel?: string;
}
```

A conversation, as signed cards or as chat bubbles.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `messages` (`ThreadMessage[]` or `ChatMessage[]`): Messages drawn with the page, oldest first. `chat`: A script fills an empty thread with `messageItem` from `utils/message-thread.ts`. Default `[]`.
- `variant` (`"default"` or `"chat"`): Thread look. `default` signs each message as a card; `chat` shows the viewer's as bubbles beside the other side's text. Default `"default"`.
- `headingTag` (`"h3"`, `"h4"`, `"h5"` or `"h6"`): Heading level of each message's writer, the next level under the section's heading. Only with `variant` `"default"`. Default `"h3"`.
- `emptyText` (`string`): Shown in place of a message with neither text nor attachments. Only with `variant` `"default"`. Default `"No text or attachments."`.
- `filesLabel` (`string`): Accessible label of a message's files. Only with `variant` `"chat"`. Default `"Attachments"`.

**Attributes**

Any other attribute of `<ol>` passes on to the element the component draws, and `class` takes utility classes.

**See also** [Guide: MessageThread](/forma/components/content/message-thread/) · [Styles: Chips](/forma/api-references/styles/fields/#chips) · [Styles: Filled, brand and outlined](/forma/api-references/styles/surfaces/#filled-brand-and-outlined)

## NoScriptNotice {#noscriptnotice}

**Component** · `src/components/content/NoScriptNotice.astro`

```ts
import NoScriptNotice from "@tangerina-io/forma/components/content/NoScriptNotice.astro";

interface Props {
  render?: boolean;
  variant?: "section" | "pinned" | "inline";
}
```

The notice a page shows when JavaScript is off.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `variant` (`"section"`, `"pinned"` or `"inline"`): `section` opens the page's main as its own section. `pinned` holds the notice at the foot of the screen, for a page whose nav overlaps its first section. `inline` is the notice alone, for a layout that places it. Default `"section"`.

**See also** [Guide: NoScriptNotice](/forma/components/content/no-script-notice/)

## Notice {#notice}

**Component** · `src/components/content/Notice.astro`

```ts
import Notice from "@tangerina-io/forma/components/content/Notice.astro";

interface Props {
  render?: boolean;
  variant?: "small" | "main";
  tone?: "note" | "info" | "warning" | "error";
  keepEmpty?: boolean;
}
```

A banner that tells the reader of a state, news, a risk or a failure.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `variant` (`"small"` or `"main"`): Type style: `main` on an action page, above its form; `small` in the header of an overview page. Default `"small"`.
- `tone` (`"note"`, `"info"`, `"warning"` or `"error"`): Color, by what the reader must do: `note` (gray) for a state that stays, often one someone chose, such as archived or ended; `info` (blue) for news of what just happened; `warning` (yellow) for a risk to act on before it goes wrong; `error` (red) for something that failed, to fix or try again. Default `"note"`.
- `keepEmpty` (`boolean`): Render the box even with no content, for a script that fills it in later. Default `false`.

**Attributes**

Any other attribute of `<p>` passes on to the element the component draws, and `class` takes utility classes.

**Slots**

It takes the default slot.

**See also** [Guide: Notice](/forma/components/content/notice/)

## PageHeader {#pageheader}

**Component** · `src/components/content/PageHeader.astro`

```ts
import PageHeader from "@tangerina-io/forma/components/content/PageHeader.astro";

interface Props {
  render?: boolean;
  heading?: string;
  text?: string;
  variant?: "small" | "medium" | "large";
  align?: "start" | "center";
  truncateText?: boolean;
  headingAttrs?: HTMLAttributes<"h1">;
  textAttrs?: HTMLAttributes<"p">;
}
```

A page's title and the sentence under it, at the top of the page.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `heading` (`string`): Page title, shown as the h1. The default slot takes its place for a title that holds markup, such as a `Spinner`.
- `text` (`string`): Lead sentence under the title. The `text` slot takes its place for a sentence that holds markup, such as a link.
- `variant` (`"small"`, `"medium"` or `"large"`): Title size. `large` for the first page of a site; `medium` for every other page; `small` for a page in a narrow column, such as a sign-in form, with its lead at the size of the text under it. Default `"medium"`.
- `align` (`"start"` or `"center"`): Content alignment. Omit to follow the content around it, such as a centered `ContentWrapper`. `center` also keeps the title to a short block, as on an error page.
- `truncateText` (`boolean`): Keep the lead to one line, cut off with an ellipsis and shown whole in a tooltip, for a lead the reader wrote, such as a subject, that may be longer than a line. Default `false`.
- `headingAttrs` (`HTMLAttributes<"h1">`): Heading attributes. Default `{}`.
- `textAttrs` (`HTMLAttributes<"p">`): Text attributes. Default `{}`.

**Attributes**

Any other attribute of `<div>` passes on to the element the component draws, and `class` takes utility classes.

**Slots**

It takes the default slot and the `text` slot.

**See also** [Guide: PageHeader](/forma/components/content/page-header/)

## PageSequence {#pagesequence}

**Component** · `src/components/content/PageSequence.astro`

```ts
import PageSequence from "@tangerina-io/forma/components/content/PageSequence.astro";

interface Props {
  render?: boolean;
  previous?: Page;
  next?: Page;
  label?: string;
  previousLabel?: string;
  nextLabel?: string;
}
```

Links to the page before and the page after, at the end of a guide.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `previous` (`Page`): Page before this one. Omit on the first page.
- `next` (`Page`): Page after this one. Omit on the last page.
- `label` (`string`): Accessible label of the links. Default `"Previous and next page"`.
- `previousLabel` (`string`): Word over the link to the page before. Default `"Previous"`.
- `nextLabel` (`string`): Word over the link to the page after. Default `"Next"`.

**Attributes**

Any other attribute of `<nav>` passes on to the element the component draws, and `class` takes utility classes.

**See also** [Guide: PageSequence](/forma/components/content/page-sequence/) · [Styles: Filled, brand and outlined](/forma/api-references/styles/surfaces/#filled-brand-and-outlined)

## ResultList {#resultlist}

**Component** · `src/components/content/ResultList.astro`

```ts
import ResultList from "@tangerina-io/forma/components/content/ResultList.astro";

interface Props {
  render?: boolean;
  items?: Result[];
  variant?: "default" | "compact";
}
```

The results of a search, as a page's list or in a search box.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `items` (`Result[]`): Rows drawn with the page. A script fills an empty list with `resultItem` from `utils/result-list.ts`. Default `[]`.
- `variant` (`"default"` or `"compact"`): List size. `default` leads a page; `compact` fits a search box. Default `"default"`.

**Attributes**

Any other attribute of `<ul>` passes on to the element the component draws, and `class` takes utility classes.

**See also** [Guide: ResultList](/forma/components/content/result-list/)

## SectionHeader {#sectionheader}

**Component** · `src/components/content/SectionHeader.astro`

```ts
import SectionHeader from "@tangerina-io/forma/components/content/SectionHeader.astro";

interface Props {
  render?: boolean;
  heading?: string;
  text?: string;
  tag?: "h2" | "h3" | "h4" | "h5" | "h6";
  variant?: "default" | "large";
  anchor?: string | false;
  headingAttrs?: HTMLAttributes<"h2">;
}
```

A section's title and the text under it, at the top of the section.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `heading` (`string`): Section title.
- `text` (`string`): Text under the title. The default slot takes its place for one or two `Paragraph`s, or for a sentence that holds markup, such as a link.
- `tag` (`"h2"`, `"h3"`, `"h4"`, `"h5"` or `"h6"`): Heading level. Default `"h2"`.
- `variant` (`"default"` or `"large"`): Title size. `default` for a section of an app's page, under a faded text; `large` for a section of a long page that reads from top to bottom, such as a product's page, under a text in full color. Default `"default"`.
- `anchor` (`string` or `false`): The link shown beside the heading on hover. An h2 links to itself, by `id` or else an id from its text; a string links to that id elsewhere, such as its section's; `false` shows none.
- `headingAttrs` (`HTMLAttributes<"h2">`): Heading attributes. Default `{}`.

**Attributes**

Any other attribute of `<div>` passes on to the element the component draws, and `class` takes utility classes.

**Slots**

It takes the default slot.

**See also** [Guide: SectionHeader](/forma/components/content/section-header/)

## StepsTimeline {#stepstimeline}

**Component** · `src/components/content/StepsTimeline.astro`

```ts
import StepsTimeline from "@tangerina-io/forma/components/content/StepsTimeline.astro";

interface Props {
  render?: boolean;
  steps?: { icon: SvgComponent; heading: string; text: string }[];
  headingTag?: "h2" | "h3" | "h4" | "h5" | "h6";
  stepLabel?: string;
}
```

A few steps in order, each an icon, a title and a line of text.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `steps` (`{ icon: SvgComponent; heading: string; text: string }[]`): The steps in order, each an icon, a title and a line of text. Text supports inline markup. Default `[]`.
- `headingTag` (`"h2"`, `"h3"`, `"h4"`, `"h5"` or `"h6"`): Heading level. Default `"h3"`.
- `stepLabel` (`string`): Word before each step's number, as in `Step 1`. Default `"Step"`.

**Attributes**

Any other attribute of `<ol>` passes on to the element the component draws, and `class` takes utility classes.

**See also** [Guide: StepsTimeline](/forma/components/content/steps-timeline/) · [Styles: Filled, brand and outlined](/forma/api-references/styles/surfaces/#filled-brand-and-outlined)

## TableOfContents {#tableofcontents}

**Component** · `src/components/content/TableOfContents.astro`

```ts
import TableOfContents from "@tangerina-io/forma/components/content/TableOfContents.astro";

interface Props {
  render?: boolean;
  headings: Heading[];
  label?: string;
  variant?: "default" | "inline";
  breaks?: RegExp;
  shorten?: (text: string, parent: string) => string;
}
```

The page's headings as links, beside the article or folded at its top.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `headings` (`Heading[]`): Headings of the page. Only h2 and h3 are listed, each h3 under the h2 before it.
- `label` (`string`): Words over the list. Default `"On this page"`.
- `variant` (`"default"` or `"inline"`): `default` is the column beside the article, from 80rem. `inline` folds at the top of the article below that. Default `"default"`.
- `breaks` (`RegExp`): Where an entry may wrap, such as after the `_` of a code name. Omit to wrap only at spaces.
- `shorten` (`(text: string, parent: string) => string`): Shortens an h3's text under its h2, such as a member's name without its owner's. Omit to show the text whole.

**Attributes**

Any other attribute of `<nav>` passes on to the element the component draws, and `class` takes utility classes.

**Slots**

It takes the default slot.

**See also** [Guide: TableOfContents](/forma/components/content/table-of-contents/) · [Styles: Faded link](/forma/api-references/styles/links/#faded-link)
