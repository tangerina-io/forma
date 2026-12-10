---
title: "Wrapper"
description: "Layout: sections, grids, columns and the rows that hold buttons."
order: 11
source: "src/components/wrapper"
---

Each entry gives the component's import, its properties, the attributes it passes on and its slots.

## ButtonWrapper {#buttonwrapper}

**Component** · `src/components/wrapper/ButtonWrapper.astro`

```ts
import ButtonWrapper from "@tangerina-io/forma/components/wrapper/ButtonWrapper.astro";

interface Props {
  render?: boolean;
  marginTop?:
    "default" | "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "auto";
}
```

A row of buttons that wraps on narrow screens.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `marginTop` (`"default"`, `"0"`, `"1"`, `"2"`, `"3"`, `"4"`, `"5"`, `"6"`, `"7"`, `"8"` or `"auto"`): Top margin. Default `"default"`.

**Attributes**

Any other attribute of `<div>` passes on to the element the component draws, and `class` takes utility classes.

**Slots**

It takes the default slot.

**See also** [Guide: ButtonWrapper](/forma/components/wrapper/button-wrapper/) · [Styles: Sections](/forma/api-references/styles/layout/#sections)

## ContentWrapper {#contentwrapper}

**Component** · `src/components/wrapper/ContentWrapper.astro`

```ts
import ContentWrapper from "@tangerina-io/forma/components/wrapper/ContentWrapper.astro";

interface Props {
  render?: boolean;
  variant?:
    | "stack"
    | "auto-width"
    | "columns"
    | "breakout"
    | "contain"
    | "sticky-content"
    | "sticky-visual"
    | "card";
  reverse?: boolean;
  centered?: boolean;
  mediaOpacity?: number;
  column1Class?: string;
  column2Class?: string;
}
```

A block of content laid out and aligned in one column or two.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `variant` (`"stack"`, `"auto-width"`, `"columns"`, `"breakout"`, `"contain"`, `"sticky-content"`, `"sticky-visual"` or `"card"`): Content layout. Default `"stack"`.
- `reverse` (`boolean`): Show the second column first. Only with `variant` `"columns"`, `"breakout"` or `"contain"`. Default `false`.
- `centered` (`boolean`): Center each column's content. Only with `variant` `"stack"`. Default `false`.
- `mediaOpacity` (`number`): Card visual opacity. Defaults to `70`. Only with `variant` `"card"`. A whole number, at least `0` and at most `100`.
- `column1Class` (`string`): First-column classes.
- `column2Class` (`string`): Second-column classes.

**Attributes**

Any other attribute of `<div>` passes on to the element the component draws, and `class` takes utility classes.

**Slots**

It takes the default slot and the `column2` slot.

**See also** [Guide: ContentWrapper](/forma/components/wrapper/content-wrapper/)

## Grid {#grid}

**Component** · `src/components/wrapper/Grid.astro`

```ts
import Grid from "@tangerina-io/forma/components/wrapper/Grid.astro";

interface Props {
  render?: boolean;
  variant?: "columns" | "autofit" | "autofill";
  xsmall?: number;
  small?: number;
  medium?: number;
  large?: number;
  maxColumnCount?: number;
  minColumnWidth?: number;
}
```

A grid of a set number of columns per screen width, or as many as fit.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `variant` (`"columns"`, `"autofit"` or `"autofill"`): Grid mode. Default `"columns"`.
- `xsmall` (`number`): Columns below 30rem. Defaults to `1`. Only with `variant` `"columns"`. A whole number, at least `1` and at most `12`. Default `1`.
- `small` (`number`): Columns from 30rem. Inherits `xsmall`. Only with `variant` `"columns"`. A whole number, at least `1` and at most `12`.
- `medium` (`number`): Columns from 48rem. Inherits `small`. Only with `variant` `"columns"`. A whole number, at least `1` and at most `12`.
- `large` (`number`): Columns from 64rem. Inherits `medium`. Only with `variant` `"columns"`. A whole number, at least `1` and at most `12`.
- `maxColumnCount` (`number`): Maximum columns. Defaults to `12`. Not with `variant` `"columns"`. A whole number, at least `1` and at most `12`.
- `minColumnWidth` (`number`): Minimum column width in rem. Defaults to `12`. Not with `variant` `"columns"`. A number, at least `1`.

**Attributes**

Any other attribute of `<div>` passes on to the element the component draws, and `class` takes utility classes.

**Slots**

It takes the default slot.

**See also** [Guide: Grid](/forma/components/wrapper/grid/)

## Section {#section}

**Component** · `src/components/wrapper/Section.astro`

```ts
import Section from "@tangerina-io/forma/components/wrapper/Section.astro";

interface Props {
  render?: boolean;
  theme?: "inherit" | "light" | "dark" | "brand";
  paddingTop?: "none" | "even" | "small" | "medium" | "large" | "navoverlap";
  paddingBottom?: "none" | "even" | "small" | "medium" | "large" | "navoverlap";
  gap?:
    | "0"
    | "1"
    | "2"
    | "3"
    | "4"
    | "5"
    | "6"
    | "7"
    | "8"
    | "small"
    | "medium"
    | "large";
  align?: "start" | "center" | "end";
  fullHeight?: boolean;
  containerClass?: string;
  containerAttrs?: HTMLAttributes<"div">;
}
```

A band of the page with its theme, its room above and below and its width.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `theme` (`"inherit"`, `"light"`, `"dark"` or `"brand"`): Color theme of element and its children. Default `"inherit"`.
- `paddingTop` (`"none"`, `"even"`, `"small"`, `"medium"`, `"large"` or `"navoverlap"`): Top padding. Default `"medium"`.
- `paddingBottom` (`"none"`, `"even"`, `"small"`, `"medium"`, `"large"` or `"navoverlap"`): Bottom padding. Default `"medium"`.
- `gap` (`"0"`, `"1"`, `"2"`, `"3"`, `"4"`, `"5"`, `"6"`, `"7"`, `"8"`, `"small"`, `"medium"` or `"large"`): Child gap. Default `"6"`.
- `align` (`"start"`, `"center"` or `"end"`): Content alignment.
- `fullHeight` (`boolean`): Fill the viewport height. Default `false`.
- `containerClass` (`string`): Inner container classes.
- `containerAttrs` (`HTMLAttributes<"div">`): Inner container attributes. Default `{}`.

**Attributes**

Any other attribute of `<section>` passes on to the element the component draws, and `class` takes utility classes.

**Slots**

It takes the default slot and the `background` slot.

**See also** [Guide: Section](/forma/components/wrapper/section/) · [Styles: Sections](/forma/api-references/styles/layout/#sections)

## SidebarLayout {#sidebarlayout}

**Component** · `src/components/wrapper/SidebarLayout.astro`

```ts
import SidebarLayout from "@tangerina-io/forma/components/wrapper/SidebarLayout.astro";

interface Props {
  render?: boolean;
  eyebrow: string;
  heading: string;
  text?: string;
  articleAttrs?: HTMLAttributes<"article">;
  headerAttrs?: HTMLAttributes<"header">;
  eyebrowAttrs?: HTMLAttributes<"div">;
}
```

A page with a sidebar, an article and a column beside it, such as a guide.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `eyebrow` (`string`): Eyebrow above the title, such as the folder the page sits in.
- `heading` (`string`): Page title, shown as the h1.
- `text` (`string`): Lead sentence under the title.
- `articleAttrs` (`HTMLAttributes<"article">`): Article attributes. Default `{}`.
- `headerAttrs` (`HTMLAttributes<"header">`): Header attributes. Default `{}`.
- `eyebrowAttrs` (`HTMLAttributes<"div">`): Eyebrow attributes. Default `{}`.

**Attributes**

Any other attribute of `<div>` passes on to the element the component draws, and `class` takes utility classes.

**Slots**

It takes the `sidebar` slot, the `notice` slot, the `actions` slot, the `links` slot, the default slot and the `aside` slot.

**See also** [Guide: SidebarLayout](/forma/components/wrapper/sidebar-layout/)
