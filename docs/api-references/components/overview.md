---
title: "Overview"
description: "The reference of Forma's components: what each one takes, folder by folder."
order: 1
---

Tangerina Forma's components are Astro components, one file each under `src/components/<folder>/`. These pages list every component with its import, its properties, the attributes it passes on and its slots. They are generated from the components' own source, so they always match it.

For examples and guidelines, start with [Get started](/forma/get-started/).

## Pages {#pages}

- [Content](/forma/api-references/components/content/): Blocks that carry a page's words: notices, lists, trails and calls to action.
- [Form](/forma/api-references/components/form/): Fields and the form that sends them, with their labels, hints and limits.
- [Global](/forma/api-references/components/global/): The parts every page shares: the bar, the footer, the sidebar and the tooltip.
- [Interactive](/forma/api-references/components/interactive/): Controls that respond to a press: buttons, menus, tabs, dialogs and pagers.
- [Item](/forma/api-references/components/item/): One item of a set, such as a card or a price plan.
- [Media](/forma/api-references/components/media/): Icons, pictures, videos, avatars and the spinner.
- [Section](/forma/api-references/components/section/): Sections of a page whose styles or scripts act on the section itself.
- [Typography](/forma/api-references/components/typography/): Headings, paragraphs, links, long text, code and keys.
- [Utility](/forma/api-references/components/utility/): Parts with little or nothing to see, such as the page head and dates.
- [Wrapper](/forma/api-references/components/wrapper/): Layout: sections, grids, columns and the rows that hold buttons.

## Conventions {#conventions}

- **Imports.** Import a component by its path under `src/`, without the `src/`, such as `import Button from "@tangerina-io/forma/components/interactive/Button.astro";`. The kind line under each heading gives the component's file.
- **Properties.** The block under the kind line gives the import and the `Props` type, where a `?` marks a property the component can do without. The list under it gives each property's type and what it does, and ends with its default when it has one. A property that only some variants take says which.
- **Rendering.** A component with a `render` property draws nothing when it is `false`, so a page can leave a part out without a condition around it.
- **Attributes.** A component that passes on other attributes names the elements that take them. `class` takes utility classes, listed in the [Styles API Reference](/forma/api-references/styles/utilities/).
- **Slots.** A component's slots are listed by name. The default slot is the content between its tags.
