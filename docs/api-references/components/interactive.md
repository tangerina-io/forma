---
title: "Interactive"
description: "Controls that respond to a press: buttons, menus, tabs, dialogs and pagers."
order: 5
source: "src/components/interactive"
---

Each entry gives the component's import, its properties, the attributes it passes on and its slots.

## Accordion {#accordion}

**Component** · `src/components/interactive/Accordion.astro`

```ts
import Accordion from "@tangerina-io/forma/components/interactive/Accordion.astro";

interface Props {
  render?: boolean;
  single?: boolean;
  openFirst?: boolean;
  preview?: boolean;
}
```

A set of items that open and close, one or several at a time.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `single` (`boolean`): Keep only one item open. Default `true`.
- `openFirst` (`boolean`): Open the first item on load. Default `false`.
- `preview` (`boolean`): Keep all items open in design mode. Default `false`.

**Attributes**

Any other attribute of `<div>` passes on to the element the component draws, and `class` takes utility classes.

**Slots**

It takes the default slot.

**See also** [Guide: Accordion](/forma/components/interactive/accordion/)

## AccordionItem {#accordionitem}

**Component** · `src/components/interactive/AccordionItem.astro`

```ts
import AccordionItem from "@tangerina-io/forma/components/interactive/AccordionItem.astro";

interface Props {
  render?: boolean;
  heading?: string;
  headingTag?: "h2" | "h3" | "h4" | "h5" | "h6";
  text?: string;
  stack?: boolean;
  open?: boolean;
}
```

One item of an Accordion: a heading that opens its content.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `heading` (`string`): Item heading.
- `headingTag` (`"h2"`, `"h3"`, `"h4"`, `"h5"` or `"h6"`): Heading level. Default `"h3"`.
- `text` (`string`): Faded lead at the top of the body, before its content.
- `stack` (`boolean`): Lay the body's blocks out as a column with space between them, such as a lead, a list and a table, rather than as flowing text. Default `false`.
- `open` (`boolean`): Open on load. Default `false`.

**Attributes**

Any other attribute of `<details>` passes on to the element the component draws, and `class` takes utility classes.

**Slots**

It takes the default slot.

**See also** [Guide: AccordionItem](/forma/components/interactive/accordion-item/)

## Button {#button}

**Component** · `src/components/interactive/Button.astro`

```ts
import Button from "@tangerina-io/forma/components/interactive/Button.astro";

interface Props {
  render?: boolean;
  variant?:
    | "main"
    | "link"
    | "play"
    | "close"
    | "arrow"
    | "chevron"
    | "plus"
    | "minus"
    | "delete";
  emphasis?: "primary" | "secondary" | "danger" | "media";
  icon?: SvgComponent;
  compact?: boolean;
  label?: string;
  pressed?: boolean;
  direction?: "forward" | "back" | "up" | "down";
  element?: "button" | "link";
  href?: string;
  type?: "button" | "submit" | "reset";
  spinner?: boolean;
  disabled?: boolean;
}
```

A button, or a link drawn as one, with words or a mark such as play, close or an arrow.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `variant` (`"main"`, `"link"`, `"play"`, `"close"`, `"arrow"`, `"chevron"`, `"plus"`, `"minus"` or `"delete"`): Button type. `arrow` has a shaft; `chevron` is the bare head, for small steps such as pages. `plus` and `minus` step a value up or down, such as a zoom. `delete` takes an item out of a list, such as a field of an input list; it is as tall as a field. Default `"main"`.
- `emphasis` (`"primary"`, `"secondary"`, `"danger"` or `"media"`): Visual emphasis. `media` is a translucent light control for a button over a video or a picture. Not with `variant` `"link"`. Default `"primary"`.
- `icon` (`SvgComponent`): Imported SVG shown before the text.
- `compact` (`boolean`): Below 48rem show only the icon; the text stays for screen readers. Only with `icon`, on the `main` variant. Default `false`.
- `label` (`string`): Accessible label. `play`: Defaults to `Play` or `Pause`. `close`: Defaults to `Close`. `arrow`, `chevron`: Defaults to `Next`, `Previous`, `Up` or `Down`. `plus`, `minus`: Defaults to `Zoom in` or `Zoom out`. `delete`: Defaults to `Delete`. Not with `variant` `"main"` or `"link"`.
- `pressed` (`boolean`): Show the pause icon and pressed state. Only with `variant` `"play"`. Default `false`.
- `direction` (`"forward"`, `"back"`, `"up"` or `"down"`): Arrow direction. `up` and `down` point along the page, such as a jump to the end of a conversation. Only with `variant` `"arrow"` or `"chevron"`. Default `"forward"`.
- `element` (`"button"` or `"link"`): Rendered element. Default `"button"`.
- `href` (`string`): Link destination. Only with `element` `"link"`.
- `type` (`"button"`, `"submit"` or `"reset"`): Native button type. Only with `element` `"button"`. Default `"button"`.
- `spinner` (`boolean`): Hold a spinner before the text, hidden until `markBusy` marks the button busy. For a written button that starts work the page waits on, such as a form's submit. Only with `element` `"button"`. Default `false`.
- `disabled` (`boolean`): Disable the button. Only with `element` `"button"`.

**Attributes**

Any other attribute of `<button>` or `<a>` passes on to the element the component draws, and `class` takes utility classes.

**Slots**

It takes the default slot.

**See also** [Guide: Button](/forma/components/interactive/button/) · [Styles: Underlined link](/forma/api-references/styles/links/#underlined-link)

## Dropdown {#dropdown}

**Component** · `src/components/interactive/Dropdown.astro`

```ts
import Dropdown from "@tangerina-io/forma/components/interactive/Dropdown.astro";

interface Props {
  render?: boolean;
  label?: string;
  toggleLabel?: string;
  variant?: "default" | "nav" | "stretch" | "menu";
  hover?: boolean;
  preview?: boolean;
}
```

A button that opens a menu or a panel under it.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `label` (`string`): Trigger text. Omit with `toggleLabel` to show only the arrow.
- `toggleLabel` (`string`): Accessible name of the trigger, when its text needs context. Must contain the trigger text.
- `variant` (`"default"`, `"nav"`, `"stretch"` or `"menu"`): Dropdown style. `nav` reads as a navigation link and opens in the flow below 48rem, as inside a mobile menu. `stretch` spans the nearest positioned ancestor below 48rem, such as a sticky nav. `menu` opens a list of actions under the trigger's end. Default `"default"`.
- `hover` (`boolean`): Open the panel while a mouse is over it, from 48rem up. Touch and keyboard still use the trigger. Default `false`.
- `preview` (`boolean`): Keep the panel open in design mode. Default `false`.

**Attributes**

Any other attribute of `<div>` passes on to the element the component draws, and `class` takes utility classes.

**Slots**

It takes the default slot.

**See also** [Guide: Dropdown](/forma/components/interactive/dropdown/)

## Marquee {#marquee}

**Component** · `src/components/interactive/Marquee.astro`

```ts
import Marquee from "@tangerina-io/forma/components/interactive/Marquee.astro";

interface Props {
  render?: boolean;
  label?: string;
  direction?: "forwards" | "backwards";
}
```

A row of items that scrolls on its own, without end.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `label` (`string`): Accessible label. Defaults to `Marquee`. Default `"Marquee"`.
- `direction` (`"forwards"` or `"backwards"`): Travel direction. Default `"forwards"`.

**Attributes**

Any other attribute of `<div>` passes on to the element the component draws, and `class` takes utility classes.

**Slots**

It takes the default slot.

**See also** [Guide: Marquee](/forma/components/interactive/marquee/)

## Modal {#modal}

**Component** · `src/components/interactive/Modal.astro`

```ts
import Modal from "@tangerina-io/forma/components/interactive/Modal.astro";

interface Props {
  render?: boolean;
  id?: string;
  label?: string;
  heading?: string;
  text?: string;
  variant?: "small" | "side-panel" | "full-screen" | "top";
  preview?: boolean;
}
```

A dialog over the page, which keeps the reader until it closes.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `id` (`string`): Modal ID for triggers, hash links, and `?modal=`. Required.
- `label` (`string`): Accessible label.
- `heading` (`string`): Title over the content, as a question the buttons answer. Plain text. Not with `variant` `"top"`.
- `text` (`string`): Faded text under the title, saying what the answer does. Plain text. The `text` slot takes its place, with one or two `Paragraph`s, for a hint that holds markup or runs to a second paragraph. Not with `variant` `"top"`.
- `variant` (`"small"`, `"side-panel"`, `"full-screen"` or `"top"`): Modal style. `top` opens near the top of the window and fills the screen on a phone, as a search box does; its content brings its own close button and scrolling. Default `"small"`.
- `preview` (`boolean`): Keep open in design mode. Default `false`.

**Attributes**

Any other attribute of `<dialog>` passes on to the element the component draws, and `class` takes utility classes.

**Slots**

It takes the default slot and the `text` slot.

**See also** [Guide: Modal](/forma/components/interactive/modal/)

## Pager {#pager}

**Component** · `src/components/interactive/Pager.astro`

```ts
import Pager from "@tangerina-io/forma/components/interactive/Pager.astro";

interface Props {
  render?: boolean;
  range?: string;
  previousLabel?: string;
  nextLabel?: string;
  live?: boolean;
}
```

The buttons that step through the pages of a list, and its range.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `range` (`string`): Range shown, such as `1–10 of 24 items`. A page's script can write it into `.pager_range` as the reader pages.
- `previousLabel` (`string`): Accessible label of the back button. Defaults to `Previous page`. Default `"Previous page"`.
- `nextLabel` (`string`): Accessible label of the next button. Defaults to `Next page`. Default `"Next page"`.
- `live` (`boolean`): Read the range out when it changes, for a page that says nothing else when it pages. Default `false`.

**Attributes**

Any other attribute of `<div>` passes on to the element the component draws, and `class` takes utility classes.

**See also** [Guide: Pager](/forma/components/interactive/pager/)

## SearchDialog {#searchdialog}

**Component** · `src/components/interactive/SearchDialog.astro`

```ts
import SearchDialog from "@tangerina-io/forma/components/interactive/SearchDialog.astro";

interface Props {
  render?: boolean;
  href?: string;
  label?: string;
  scope?: string;
  action?: string;
  actionHref?: string;
  actionIcon?: SvgComponent;
  variant?: "compact" | "large" | "icon-only";
  maxLength?: number;
}
```

A search field that opens in a box over the page, with its results.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `href` (`string`): Page that lists every result, which the "View all results" link opens with the words as `q`, and Enter in the field when there is no `action`. Required.
- `label` (`string`): Words of the trigger and the field, and the box's accessible name. Default `"Search"`.
- `scope` (`string`): What the search keeps to, such as a product's version, as a removable chip in the field. A script changes it with `showScope` from `utils/search-dialog.ts`.
- `action` (`string`): Words of a row above the results that takes the words elsewhere, such as `Ask`; the words follow in quotes. Enter in the field opens it. Omit to leave the row out.
- `actionHref` (`string`): Page the action row opens with the words as `q`. Required with `action`.
- `actionIcon` (`SvgComponent`): Imported SVG before the action row's words.
- `variant` (`"compact"`, `"large"` or `"icon-only"`): Trigger style. `compact` fits a nav bar; `large` leads a page; `icon-only` is a search button for a phone's top bar. Default `"compact"`.
- `maxLength` (`number`): Longest value the field takes. Defaults to none. A whole number, at least `1`.

**Attributes**

Any other attribute of `<div>` passes on to the element the component draws, and `class` takes utility classes.

**See also** [Guide: SearchDialog](/forma/components/interactive/search-dialog/) · [Styles: Faded link](/forma/api-references/styles/links/#faded-link) · [Styles: Highlighted field](/forma/api-references/styles/fields/#highlighted-field) · [Styles: Chips](/forma/api-references/styles/fields/#chips)

## SearchPager {#searchpager}

**Component** · `src/components/interactive/SearchPager.astro`

```ts
import SearchPager from "@tangerina-io/forma/components/interactive/SearchPager.astro";

interface Props {
  render?: boolean;
  label: string;
  emptyHeading: string;
  emptyText?: string;
  emptyHeadingTag?: "h2" | "h3" | "h4" | "h5" | "h6";
  filters?: readonly Filter[];
  pageSize?: number;
}
```

A search field over a list, which filters and pages it.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `label` (`string`): Field label.
- `emptyHeading` (`string`): What is empty, as a short title.
- `emptyText` (`string`): What to do about it.
- `emptyHeadingTag` (`"h2"`, `"h3"`, `"h4"`, `"h5"` or `"h6"`): Heading level of `emptyHeading`. Default `"h3"`.
- `filters` (`readonly Filter[]`): Attributes the Filter button offers, each row carrying its values as `data-filter-<key>` (see `filterAttributes`). Omit for no Filter button. Default `[]`.
- `pageSize` (`number`): Items per page. A whole number, at least `1`. Default `10`.

**Attributes**

Any other attribute of `<div>` passes on to the element the component draws, and `class` takes utility classes.

**Slots**

It takes the default slot.

**See also** [Guide: SearchPager](/forma/components/interactive/search-pager/) · [Styles: Menus](/forma/api-references/styles/menus/)

## Slider {#slider}

**Component** · `src/components/interactive/Slider.astro`

```ts
import Slider from "@tangerina-io/forma/components/interactive/Slider.astro";

interface Props {
  render?: boolean;
  label?: string;
  variant?: "bleed" | "crop-start" | "contained";
  xsmall?: number;
  small?: number;
  medium?: number;
  large?: number;
}
```

A row of slides that scrolls sideways, with its arrows.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `label` (`string`): Accessible label. Defaults to `Slider`. Default `"Slider"`.
- `variant` (`"bleed"`, `"crop-start"` or `"contained"`): Slider bounds. Default `"bleed"`.
- `xsmall` (`number`): Slides shown below 30rem. Defaults to `1.02`. A number, at least `1` and at most `12`. Default `1.02`.
- `small` (`number`): Slides shown from 30rem. Inherits `xsmall`. A number, at least `1` and at most `12`.
- `medium` (`number`): Slides shown from 48rem. Inherits `small`. A number, at least `1` and at most `12`.
- `large` (`number`): Slides shown from 64rem. Inherits `medium`. A number, at least `1` and at most `12`.

**Attributes**

Any other attribute of `<div>` passes on to the element the component draws, and `class` takes utility classes.

**Slots**

It takes the default slot.

**See also** [Guide: Slider](/forma/components/interactive/slider/)

## SplitButton {#splitbutton}

**Component** · `src/components/interactive/SplitButton.astro`

```ts
import SplitButton from "@tangerina-io/forma/components/interactive/SplitButton.astro";

interface Props {
  render?: boolean;
  label?: string;
  toggleLabel?: string;
  buttonAttrs?: HTMLAttributes<"button">;
}
```

A button with a second one beside it that opens more choices.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `label` (`string`): Text of the main button. Omit when the `button` slot fills it, as for words that change with what it did.
- `toggleLabel` (`string`): Accessible name of the button that opens the menu. Required.
- `buttonAttrs` (`HTMLAttributes<"button">`): Attributes for the main button, such as a `data-` hook its script finds it by. Default `{}`.

**Attributes**

Any other attribute of `<div>` passes on to the element the component draws, and `class` takes utility classes.

**Slots**

It takes the default slot and the `button` slot.

**See also** [Guide: SplitButton](/forma/components/interactive/split-button/)

## SuggestionCards {#suggestioncards}

**Component** · `src/components/interactive/SuggestionCards.astro`

```ts
import SuggestionCards from "@tangerina-io/forma/components/interactive/SuggestionCards.astro";

interface Props {
  render?: boolean;
  items: { label?: string; text: string }[];
  shown?: number;
  label?: string;
}
```

A few cards of words to pick from, such as questions to ask.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `items` (`{ label?: string; text: string }[]`): What a person can pick, each a card of its words under a short label, such as a question under its topic. A card's button carries its words in `data-suggestion`, for the site's script to act on.
- `shown` (`number`): How many cards show at a time, picked at random as the page opens. A whole number, at least `1`. Default `3`.
- `label` (`string`): Accessible label of the list. Default `"Suggested questions"`.

**Attributes**

Any other attribute of `<ul>` passes on to the element the component draws, and `class` takes utility classes.

**See also** [Guide: SuggestionCards](/forma/components/interactive/suggestion-cards/)

## TabLink {#tablink}

**Component** · `src/components/interactive/TabLink.astro`

```ts
import TabLink from "@tangerina-io/forma/components/interactive/TabLink.astro";

interface Props {
  render?: boolean;
  selected?: boolean;
}
```

One tab of a Tabs set.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `selected` (`boolean`): Show this tab first, instead of the first tab. Default `false`.

**Attributes**

Any other attribute of `<button>` passes on to the element the component draws, and `class` takes utility classes.

**Slots**

It takes the default slot.

**See also** [Guide: TabLink](/forma/components/interactive/tab-link/)

## Tabs {#tabs}

**Component** · `src/components/interactive/Tabs.astro`

```ts
import Tabs from "@tangerina-io/forma/components/interactive/Tabs.astro";

interface Props {
  render?: boolean;
  variant?: "horizontal" | "side";
  centered?: boolean;
  playback?: "manual" | "auto";
  preview?: boolean;
}
```

Panels behind a row of tabs, shown one at a time.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `variant` (`"horizontal"` or `"side"`): Tab layout. Default `"horizontal"`.
- `centered` (`boolean`): Center the row of tabs, under a centered heading. Horizontal tabs only. Default `false`.
- `playback` (`"manual"` or `"auto"`): Panel playback. Default `"manual"`.
- `preview` (`boolean`): Show all panels in design mode. Default `false`.

**Attributes**

Any other attribute of `<div>` passes on to the element the component draws, and `class` takes utility classes.

**Slots**

It takes the `links` slot and the default slot.

**See also** [Guide: Tabs](/forma/components/interactive/tabs/)
