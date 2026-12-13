---
name: forma
description: Build or change pages, components and styles with Forma, the Tangerina design system in the package @tangerina-io/forma. Use before adding a page, a section, a component or a style to a site that uses it.
---

# Forma

Forma, the package `@tangerina-io/forma`, holds the components, styles, icons, brand marks and font that the Tangerina
sites share. Its documentation is at https://help.tangerina.io/forma/latest/: a page with examples for each component,
and the API references of the properties and tokens. Read a component's page before using it.

## Imports

- A component by its folder and name: `@tangerina-io/forma/components/<folder>/<Name>.astro`.
- An icon as an SVG component: `@tangerina-io/forma/assets/icons/<name>.svg`, drawn with `Icon` or passed to a
  component's `icon` property.
- A helper: `@tangerina-io/forma/utils/<name>.ts`. A site's server code, anything its Node tests import, never imports
  one: Node runs no TypeScript from `node_modules`, so it keeps its own copy.
- The layout imports `@tangerina-io/forma/styles/global.css` once and uses `BaseHead` in the head.

## Building a page

- Compose the page from Forma's components: `Section`, `Grid`, `Slider` and the other layout components, rather than an
  ordinary layout hidden inside a custom component.
- Most sections need no new component: a `Section`, a `ContentWrapper` inside it, and the `Eyebrow`, `Heading`,
  `Paragraph` and `ButtonWrapper` inside that. Prefer `ContentWrapper` to a plain `div`: its alignment moves the text
  and the buttons inside together.
- No `<Fragment>` just to group markup. Use one only when a named slot needs several siblings and a real element would
  change the layout or semantics.
- Utility classes override one instance of a component, a change or two that stand on their own. A look that needs
  several of them together is a variant of the component.
- Never use the `title` attribute for a tooltip. Put `data-tooltip-overflow` on an element that may cut its text off,
  and `data-tooltip="…"` on an element for a short hint; the layout's `Tooltip` shows both.
- Every banner is a `Notice`. Its `tone` says what the reader must do: `note` for a state that stays, `info` for news of
  what just happened, `warning` for a risk to act on, and `error` for something that failed.

## A site's own component

- Create one only when custom CSS or a script belongs to an element or its children, and keep that code in the
  component, never in the page. Grouping markup or shortening a page is not a reason.
- Wrap the smallest subtree that owns the CSS or script: a custom card stays inside the existing `Grid`.
- Never put a custom class on a Forma component or target one beneath a custom class; pass it utility classes only.
- Name a content block for its role in full words, such as `HeroBlog`, in `src/components/content/`. A whole section,
  when its styles act on the section itself, goes in `src/components/section/`.
- Its styles live in its own `<style is:global>` under `@layer components`. The root class ends in `_wrap` and each
  child is prefixed with the family name: `.blog-gallery_wrap`, `.blog-gallery_title`. Lengths are `rem`, `ch` for a
  text's width and `em` for what follows the font size, never `px`.
- A graphic that scales as one piece is an artboard with `container-type: inline-size`, an `aspect-ratio`, and every
  length inside in `cqw`, the one exception to the `rem` tokens.

## Changing Forma

A component, style, icon or helper that any site could use belongs in Forma, and so does a variant or property a site
wants on one of its components. Change it in the Forma repository, `tangerina-io/forma`, never in the copy in
`node_modules`: a release brings it to every site. A part only this site uses stays in its own `src/`.
