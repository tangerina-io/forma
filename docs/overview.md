---
title: Overview
description: Learn what Tangerina Forma holds and how it is built.
order: 1
---

Tangerina Forma is a design system with the styles, components, icons and font of every Tangerina site.

- [Get started](/forma/get-started/): install the package, load its styles and font, and place your first component.
- [Foundations](/forma/foundations/overview/): the tokens of color, type, spacing, corners and motion, the icons and a
  list of all components.
- [Patterns](/forma/patterns/overview/): the classes several components share, for fields, menus, surfaces, tables,
  text and layout, and the utilities.
- [License](/forma/license/): the package is free to use under the MIT License.

## What the package holds

The Tangerina website, the Account site and the Help site are built from the same parts. They live in
`@tangerina-io/forma`, and each site installs them like any other dependency.

- **Tokens and styles**: the colors of the light, dark and brand themes, the type scale, the spacing, the radii and the
  motion, as CSS custom properties, with the pattern and utility classes built on them.
- **Components**: Astro components for every part a page needs, from a button to a sign-in layout. They ship as
  source, and your site's build compiles them.
- **Icons and the font**: the UI icons, the Tangerina, Deformable and Forma marks, and the Inter variable font.
- **Rules and skills**: `LUMOS.md`, the rules for building pages and components, and the skills that help an AI
  assistant follow them.

## How it is built

The package is built on Lumos for Astro, a component framework styled with plain CSS and custom properties. A page is
composed from components, and each component owns its CSS and script. A look that several places share is a variant of
a component, never a stack of classes. Every style sits in a cascade layer, so a utility class always wins over a
component, and a component over a pattern.
