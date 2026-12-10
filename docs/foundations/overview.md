---
title: Overview
description: The tokens every style is built on, from color and type to spacing, corners and motion, the kinds of link, the icons and a list of all components.
order: 1
---

A token is a CSS custom property of `styles/base.css`, which loads with `styles/global.css`. Name the token, such as
`var(--space-5)`, never its value, so one change to it reaches every site.

The [Styles API Reference](/forma/api-references/styles/overview/) lists every token with its value.

## Pages

- [Color](/forma/foundations/color/): The swatches the palette is drawn from, and the colors each theme gives them:
  light, dark and brand.
- [Typography](/forma/foundations/typography/): One family, Inter, set in a fluid scale: every size grows with the
  window between 320 and 1440 pixels wide.
- [Spacing](/forma/foundations/spacing/): The steps of room between and inside elements, the room around sections, the
  page's margins and widths, and the sizes of controls.
- [Radius](/forma/foundations/radius/): The corners of every box, from a highlight in a line of text to a round button,
  and the widths of borders and focus rings.
- [Motion and elevation](/forma/foundations/motion-and-elevation/): How fast things change under the pointer or open,
  the one shadow of a floating panel, and how a control that does nothing now, or a control's icon, fades.
- [Links](/forma/foundations/links/): The four kinds of link and how to pick one: card, button, faded and underlined.
- [Icons](/forma/foundations/icons/): Every UI icon, the Tangerina, Deformable and Forma brand marks and the logos the
  sites link to, each an SVG on a 24 by 24 frame.
- [Components](/forma/foundations/components/): Every component of the package, by folder.
