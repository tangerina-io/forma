---
title: "Item"
description: "One item of a set, such as a card or a price plan."
order: 6
source: "src/components/item"
---

Each entry gives the component's import, its properties, the attributes it passes on and its slots.

## Card {#card}

**Component** · `src/components/item/Card.astro`

```ts
import Card from "@tangerina-io/forma/components/item/Card.astro";

interface Props {
  render?: boolean;
  eyebrow?: string;
  heading?: string;
  headingTag?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  text?: string;
  buttonLabel?: string;
  buttonHref?: string;
  buttonAriaLabel?: string;
  variant?: "default" | "compact" | "cover" | "stacked";
  theme?: "inherit" | "light" | "dark" | "brand" | "invert";
  markup?: boolean;
  icon?: SvgComponent;
  iconColor?: "inherit" | "text" | "accent";
  iconSize?: "default" | "huge";
  image?: ImageMetadata | string;
  imageAlt?: string;
}
```

A box for one item of a set, with its icon or picture, title, text and button.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `eyebrow` (`string`): Eyebrow text. Supports inline markup.
- `heading` (`string`): Card title. Supports inline markup.
- `headingTag` (`"h1"`, `"h2"`, `"h3"`, `"h4"`, `"h5"` or `"h6"`): Heading level. Default `"h3"`.
- `text` (`string`): Body text. Supports inline markup.
- `buttonLabel` (`string`): Button label. Omit to hide the button.
- `buttonHref` (`string`): Button destination. Omit for a `<button>`.
- `buttonAriaLabel` (`string`): Accessible label of the button. Defaults to `buttonLabel`.
- `variant` (`"default"`, `"compact"`, `"cover"` or `"stacked"`): Card layout. Default `"default"`.
- `theme` (`"inherit"`, `"light"`, `"dark"`, `"brand"` or `"invert"`): Color theme of element and its children. Not with `variant` `"stacked"`. Default `"inherit"`.
- `markup` (`boolean`): Set to `false` to show the eyebrow, title and body text as plain text. Default `true`.
- `icon` (`SvgComponent`): Imported SVG shown above the title. Omit to hide the icon. Only with `variant` `"default"` or `"compact"`.
- `iconColor` (`"inherit"`, `"text"` or `"accent"`): Icon color: the color around it, the text color for a quieter card, or the headings' accent to lead with. Only with `variant` `"default"` or `"compact"`. Default `"inherit"`.
- `iconSize` (`"default"` or `"huge"`): Icon size: `huge` for a product icon, whose tile holds fine detail. Only with `variant` `"default"` or `"compact"`. Default `"default"`.
- `image` (`ImageMetadata` or `string`): Image source. Only with `variant` `"cover"` or `"stacked"`.
- `imageAlt` (`string`): Image alt text. Omit for decorative images. Only with `variant` `"cover"` or `"stacked"`.

**Attributes**

Any other attribute of `<div>` passes on to the element the component draws, and `class` takes utility classes.

**See also** [Guide: Card](/forma/components/item/card/) · [Styles: Filled, brand and outlined](/forma/api-references/styles/surfaces/#filled-brand-and-outlined)

## PricingPlan {#pricingplan}

**Component** · `src/components/item/PricingPlan.astro`

```ts
import PricingPlan from "@tangerina-io/forma/components/item/PricingPlan.astro";

interface Props {
  render?: boolean;
  heading?: string;
  headingTag?: "h2" | "h3" | "h4" | "h5" | "h6";
  price?: string;
  priceNote?: string;
  text?: string;
  features?: string[];
  buttonLabel?: string;
  buttonHref?: string;
  variant?: "default" | "featured";
}
```

One plan of a price table: its price, what it includes and its button.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `heading` (`string`): Plan name.
- `headingTag` (`"h2"`, `"h3"`, `"h4"`, `"h5"` or `"h6"`): Heading level. Default `"h3"`.
- `price` (`string`): Price as shown, with its currency sign.
- `priceNote` (`string`): Short line beside the price, such as how often it is paid.
- `text` (`string`): Body text. Supports inline markup.
- `features` (`string[]`): What the plan includes, one line each. Supports inline markup. Default `[]`.
- `buttonLabel` (`string`): Button label. Omit to hide the button. Buttons in the default slot replace it, for a plan with several.
- `buttonHref` (`string`): Button destination.
- `variant` (`"default"` or `"featured"`): Plan style. `featured` outlines the plan and gives it the primary button. Default `"default"`.

**Attributes**

Any other attribute of `<div>` passes on to the element the component draws, and `class` takes utility classes.

**Slots**

It takes the default slot.

**See also** [Guide: PricingPlan](/forma/components/item/pricing-plan/) · [Styles: Filled, brand and outlined](/forma/api-references/styles/surfaces/#filled-brand-and-outlined) · [Styles: Accent and prices](/forma/api-references/styles/text/#accent-and-prices)
