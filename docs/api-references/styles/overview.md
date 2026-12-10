---
title: "Overview"
description: "The reference of Forma's styles: every custom property and class of its stylesheets."
order: 1
---

Tangerina Forma's styles are plain CSS: custom properties, which the documentation calls tokens, and classes. These pages list every token with its value and every class with what it is for, grouped as the Foundations and Patterns pages group them. They are generated from the stylesheets, so they always match them.

## Pages {#pages}

- [Color](/forma/api-references/styles/color/): The swatches of the palette, the theme classes, and the color each theme gives each role.
- [Typography](/forma/api-references/styles/typography/): The font families and weights, letter spacing, line heights and the tokens and class of each type style.
- [Spacing](/forma/api-references/styles/spacing/): The steps of space, the section spaces, the page's margins and widths, the fluid scale and the sizes of controls.
- [Radius](/forma/api-references/styles/radius/): The six radii, and the widths of borders and focus rings.
- [Motion and elevation](/forma/api-references/styles/motion-and-elevation/): The durations and curves of hovers and openings, the shadow of a floating panel, the opacity of a disabled control, and the class that fades a control's icon.
- [Links](/forma/api-references/styles/links/): The classes of an underlined link and of the faded link of a navigation part.
- [Fields](/forma/api-references/styles/fields/): The classes of a form field, a highlighted field and the chips a reader puts in.
- [Menus](/forma/api-references/styles/menus/): The classes of a menu's rows and of the panel a script opens.
- [Surfaces](/forma/api-references/styles/surfaces/): The classes of a card's look on a plain box.
- [Tables](/forma/api-references/styles/tables/): The classes of a frame for wide tables and of rows that fold into lines.
- [Text](/forma/api-references/styles/text/): The classes of headings and text, a heading's accent and anchor, keys, and a price on one baseline.
- [Layout](/forma/api-references/styles/layout/): The classes of sections, flex and grid layouts, and the helpers for margins, covers, display and media.
- [Utilities](/forma/api-references/styles/utilities/): Every single-purpose class of utilities.css, with what it sets.

## Conventions {#conventions}

- **Imports.** A site imports one stylesheet, once, in its layout: `import "@tangerina-io/forma/styles/global.css";`. It loads `base.css`, `patterns.css` and `utilities.css` in the layers `base`, `patterns`, `components` and `utilities`, lowest priority first, so a utility always wins over a component's own style.
- **Tokens.** Use a token with `var()`, such as `var(--space-4)`. A component names a role, such as `--background-2`, never a swatch, so it works in every theme.
- **Fluid sizes.** A fluid size grows with the window. Its value is written as its range in pixels: the first number at 320 pixels wide, the second from 1440. Its `-min` and `-max` tokens hold the two numbers.
- **Entries.** A **Properties** table lists tokens and a **Classes** table lists classes.
- **Classes.** A pattern class is drawn by the components and may be put on plain HTML that no component fits. A utility class changes one thing on one element.
