---
title: "Utility"
description: "Parts with little or nothing to see, such as the page head and dates."
order: 10
source: "src/components/utility"
---

Each entry gives the component's import, its properties, the attributes it passes on and its slots.

## BaseHead {#basehead}

**Component** · `src/components/utility/BaseHead.astro`

```ts
import BaseHead from "@tangerina-io/forma/components/utility/BaseHead.astro";

interface Props {
  siteName: string;
  siteDescription: string;
  noindexRoutes?: string[];
  title?: string;
  description?: string;
  image?: string;
  type?: "website" | "article";
  noindex?: boolean;
  canonical?: string;
  colorScheme?: boolean;
  hashable?: boolean;
}
```

The tags of a page's head: title, description, social cards, font, theme and layers.

**Properties**

- `siteName` (`string`): The site's name, after every page title and as the social site name.
- `siteDescription` (`string`): The site's description, for pages that give none.
- `noindexRoutes` (`string[]`): Routes hidden from search. Each site keeps its own list. Default `[]`.
- `title` (`string`): Page title. The site name is appended.
- `description` (`string`): Page and social description. Defaults to the site's description. Default: the value of `siteDescription`.
- `image` (`string`): Social image. Defaults to `/og-image.png`. Default `"/og-image.png"`.
- `type` (`"website"` or `"article"`): Open Graph type. Default `"website"`.
- `noindex` (`boolean`): Override the site's hidden routes for this page's robots tag.
- `canonical` (`string`): Path of the page search engines should index instead, such as the latest version of an older page.
- `colorScheme` (`boolean`): Tells the browser the page draws both color schemes, so its own controls and scroll bars follow the theme. Default `true`.
- `hashable` (`boolean`): Write the inline layer style and theme script as the exact text of `utils/head.ts`, so a site with a Content Security Policy can hash the same text. Default `false`.

**See also** [Guide: BaseHead](/forma/components/utility/base-head/)

## DropOnceParameter {#droponceparameter}

**Component** · `src/components/utility/DropOnceParameter.astro`

```ts
import DropOnceParameter from "@tangerina-io/forma/components/utility/DropOnceParameter.astro";

interface Props {
  render?: boolean;
  parameter?: string;
}
```

A script that takes a one-time parameter off the address once its news has shown.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `parameter` (`string`): The address's query parameter that carries news to show once. Default `"made"`.

**See also** [Guide: DropOnceParameter](/forma/components/utility/drop-once-parameter/)

## ExamplePage {#examplepage}

**Component** · `src/components/utility/ExamplePage.astro`

```ts
import ExamplePage from "@tangerina-io/forma/components/utility/ExamplePage.astro";

interface Props {
  title: string;
  sample?: boolean;
}
```

The page around an example that a documentation page shows in a frame.

**Properties**

- `title` (`string`): The page's title: the example's name.
- `sample` (`boolean`): Tells the frame the height the example needs: set for a sample, left off for a whole page. Default `false`.

**Slots**

It takes the `head` slot and the default slot.

**See also** [Guide: ExamplePage](/forma/components/utility/example-page/)

## FormattedDate {#formatteddate}

**Component** · `src/components/utility/FormattedDate.astro`

```ts
import FormattedDate from "@tangerina-io/forma/components/utility/FormattedDate.astro";

interface Props {
  render?: boolean;
  date: Date;
  variant?: "long-date" | "medium-date" | "long-date-time" | "medium-date-time";
  locale?: string;
  timeZone?: string;
  format?: Intl.DateTimeFormatOptions;
}
```

A date written for the reader, in a `time` element.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `date` (`Date`): Date to format.
- `variant` (`"long-date"`, `"medium-date"`, `"long-date-time"` or `"medium-date-time"`): Date style, one of `DATE_FORMATS` in `utils/format.ts`: a date with its month in full or short, alone or with the time and its zone. Default `"long-date"`.
- `locale` (`string`): BCP 47 locale. Defaults to `SITE_LOCALE`. Default `SITE_LOCALE`.
- `timeZone` (`string`): IANA time zone. Defaults to `UTC`. Default `"UTC"`.
- `format` (`Intl.DateTimeFormatOptions`): `Intl.DateTimeFormat` options, in place of the `variant`, for a date no variant writes. Default: worked out from `variant`.

**See also** [Guide: FormattedDate](/forma/components/utility/formatted-date/)

## LayerOrder {#layerorder}

**Component** · `src/components/utility/LayerOrder.astro`

```ts
import LayerOrder from "@tangerina-io/forma/components/utility/LayerOrder.astro";
```

The order of the cascade layers, set before any style loads.

**Properties**

It takes no properties.

**See also** [Guide: LayerOrder](/forma/components/utility/layer-order/)

## ThemeRestore {#themerestore}

**Component** · `src/components/utility/ThemeRestore.astro`

```ts
import ThemeRestore from "@tangerina-io/forma/components/utility/ThemeRestore.astro";
```

A script that puts the reader's theme back before the page draws.

**Properties**

It takes no properties.

**See also** [Guide: ThemeRestore](/forma/components/utility/theme-restore/)
