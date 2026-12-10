---
title: "Links"
description: "The classes of an underlined link and of the faded link of a navigation part."
order: 7
source: "src/styles/patterns.css"
---

The link classes of `patterns.css`. The components draw them; put one on plain HTML only for a link no component fits. Their colors are the link roles of the Color page.

**See also** [Guide: Links](/forma/foundations/links/)

## Underlined link {#underlined-link}

[`TextLink`](/forma/api-references/components/typography/#textlink), [`Button`](/forma/api-references/components/interactive/#button) with `variant="link"`, [`FileList`](/forma/api-references/components/content/#filelist), `data-table-link` and `data-table-action` draw it. A link with no class, such as one written in Markdown, is underlined too.

**Classes**

| Class             | Description                                                                                                                                           |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `underlined-link` | Every link an author writes, in a sentence or alone, with or without an icon: in the link color and underlined. It does not change under the pointer. |

## Faded link {#faded-link}

[`NavLink`](/forma/api-references/components/global/#navlink), [`SidebarNav`](/forma/api-references/components/global/#sidebarnav), [`TableOfContents`](/forma/api-references/components/content/#tableofcontents), [`Breadcrumbs`](/forma/api-references/components/content/#breadcrumbs), [`Footer`](/forma/api-references/components/global/#footer) and the View all results link of [`SearchDialog`](/forma/api-references/components/interactive/#searchdialog) draw it. It works only inside a `nav`, the footer, the table of contents or the search box, so a navigation list a site builds sits in `<nav aria-label="…">`.

**Classes**

| Class        | Description                                                                                                                                                                             |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `faded-link` | A link of a navigation part: faded, with no underline. The page shown (`aria-current`) is in full color and medium weight; focus and the pointer turn the text and its icon full color. |
