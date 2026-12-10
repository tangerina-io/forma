---
title: "Section"
description: "Sections of a page whose styles or scripts act on the section itself."
order: 8
source: "src/components/section"
---

Each entry gives the component's import, its properties, the attributes it passes on and its slots.

## AuthSplit {#authsplit}

**Component** · `src/components/section/AuthSplit.astro`

```ts
import AuthSplit from "@tangerina-io/forma/components/section/AuthSplit.astro";

interface Props {
  render?: boolean;
  siteName: string;
  suffix?: string;
  legal: ComponentProps<typeof Footer>["legal"];
}
```

The sign-in page's layout: the form beside a picture.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `siteName` (`string`): The site's name, read out for the logo link.
- `suffix` (`string`): Word after the logo's name that names the site, such as `Account`.
- `legal` (`ComponentProps<typeof Footer>["legal"]`): Legal links beside the copyright.

**Attributes**

Any other attribute of `<div>` passes on to the element the component draws, and `class` takes utility classes.

**Slots**

It takes the default slot and the `art` slot.

**See also** [Guide: AuthSplit](/forma/components/section/auth-split/)

## HeroScroll {#heroscroll}

**Component** · `src/components/section/HeroScroll.astro`

```ts
import HeroScroll from "@tangerina-io/forma/components/section/HeroScroll.astro";

interface Props {
  render?: boolean;
  src?: string;
  poster?: string;
  label?: string;
  theme?: "inherit" | "light" | "dark" | "brand";
  paddingTop?: "none" | "even" | "small" | "medium" | "large" | "navoverlap";
  paddingBottom?: "none" | "even" | "small" | "medium" | "large" | "navoverlap";
}
```

A first section over a video that plays as the page scrolls.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `src` (`string`): Video URL. Omit to render nothing.
- `poster` (`string`): Poster image URL.
- `label` (`string`): Accessible label.
- `theme` (`"inherit"`, `"light"`, `"dark"` or `"brand"`): Color theme of element and its children. Default `"dark"`.
- `paddingTop` (`"none"`, `"even"`, `"small"`, `"medium"`, `"large"` or `"navoverlap"`): Top padding.
- `paddingBottom` (`"none"`, `"even"`, `"small"`, `"medium"`, `"large"` or `"navoverlap"`): Bottom padding.

**Slots**

It takes the default slot.

**See also** [Guide: HeroScroll](/forma/components/section/hero-scroll/)
