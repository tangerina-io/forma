---
title: Links
description: The four kinds of link, the questions that pick one, and the two links that are none of them.
order: 7
source: src/styles/patterns.css
---

Every link is one of four kinds, except the logo and heading anchors ([Exceptions](#exceptions)). Two kinds are boxes
and two are text. The component or the place a link sits in draws its look, so a page never picks it by hand.

The [Styles API Reference](/forma/api-references/styles/links/) lists the link classes, and the
[Color](/forma/api-references/styles/color/#links) page the link colors of each theme.

## How to choose

Ask the questions in order. The first yes decides.

1. **Is the whole card, tile or row the target?** A box that holds more than a label: a picture, a second line or a
   mark. It is a [card link](#card-link).
2. **Is it one of the place's actions?** A call to action, a form's row, a danger action, the nav's actions or the skip
   link. It is a [button link](#button-link).
3. **Is it inside a navigation part?** The nav, the sidebar, On this page, the breadcrumbs, the footer, the search box,
   or a navigation list a site builds. It is a [faded link](#faded-link).
4. **None of the above?** Every link an author writes: in a sentence, alone, led by an icon, in a list of files, or as
   a table row's name or action. It is an [underlined link](#underlined-link).

## Card link

The whole card, tile or row is the target.

- **Look**: a card, tile or row, with no underline.
- **Under the pointer**: its border, fill or picture changes.
- **Parts**: `Card`, `PageSequence` for the previous and next pages, `ResultList` for search results, and the
  [menu rows](/forma/patterns/menus/) (`menu-item`).
- **Not for**: a box that holds only a label, such as Get started: that is a button link. A list entry that is only a
  label, even one as wide as its list: a faded link in a navigation part, such as a sidebar entry, and an underlined
  link anywhere else. A table row: only its name is the link ([Tables](/forma/patterns/tables/)).

### A card

A card with a `buttonHref` is one link: its button covers the card, and a `stacked` card's link has no underline
and ends in a chevron.

<!-- render: _examples/links/link-card.astro -->

<!-- code: _examples/links/link-card.astro -->

## Button link

One of the place's actions, drawn as a box.

- **Look**: a box, `primary` for the main action, `secondary` or `danger` for the rest.
- **Under the pointer**: its fill changes.
- **Parts**: `Button` with `element="link"`, and `SkipLink`.
- **Use for**: a call to action, such as Get started or View on GitHub; a form's row, such as Cancel or Back beside
  Save; a danger action that opens its page, such as Delete project; the nav's actions, such as Sign in; the skip link.
- **Not for**: a card with a button inside, since the card is the target: that is a card link. A lone link, such as
  View source, Forgot your password? or Back to sign in: that is an underlined link.

### A call to action

<!-- render: _examples/links/link-button.astro -->

<!-- code: _examples/links/link-button.astro -->

## Faded link

A link inside a navigation part.

- **Look**: faded text, with no underline. The page shown is in full color and medium weight.
- **Under the pointer**: the text and its icon turn full color. Keyboard focus turns them full color too.
- **Parts**: `Nav` and its `NavLink`, `SidebarNav`, `TableOfContents`, `Breadcrumbs`, `Footer`, the View all results
  link of `SearchDialog`, and the `faded-link` class inside a `nav`.
- **Not for**: any link an author writes in content, even in a list or led by an icon: that is an underlined link.

Faded text is the same gray as text that is not a link, such as a file's size or a caption. Outside a navigation part a
faded link reads as plain text, and a phone has no hover to tell them apart. So `faded-link` works only inside a `nav`,
the footer, the table of contents or the search box, and no component takes a property that fades its link.

### A navigation list

For a navigation list no component fits, such as a workspace's sections, put `faded-link` on each link inside a
`nav` named by its `aria-label`. Mark the page shown with `aria-current="page"`. A link to another site ends in the
`arrow-up-right` icon, as `NavLink` draws it.

<!-- render: _examples/links/faded-link.astro -->

<!-- code: _examples/links/faded-link.astro -->

## Underlined link

Every link an author writes.

- **Look**: the text color, underlined.
- **Under the pointer**: no change. The underline already marks it, and a phone has no hover.
- **Parts**: `TextLink`, `Button` with `element="link"` and `variant="link"`, `FileList`, `data-table-link`,
  `data-table-action`, and the `underlined-link` class for a link no component fits. A link with no class, such as one
  written in Markdown, is underlined too.
- **Use for**: a link in a sentence, in a paragraph or a notice (`TextLink`) or in Markdown; a link alone, words only,
  such as Forgot your password? or Back to sign in (`TextLink`); a link led by an icon, such as View
  source (`Button` with `variant="link"`); a list of files (`FileList`); the name of a table row, such as a device
  (`data-table-link`); a table's action, such as Remove (`data-table-action`).
- **Not for**: one of the place's actions: that is a button link. A link inside a navigation part: that is a faded
  link.

### In a sentence, alone and led by an icon

<!-- render: _examples/links/underlined-link.astro -->

<!-- code: _examples/links/underlined-link.astro -->

## Exceptions

- **The logo.** A brand mark is never faded. `Logo` with an `href` is in full color and dims under the pointer.
- **Heading anchors.** The link icon beside a heading, `heading-anchor`, is hidden until the pointer is on the heading,
  and turns the brand's orange under the pointer.
