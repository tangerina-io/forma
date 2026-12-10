---
title: Get started
description: Install the package in an Astro site, load its font, styles and head, and build a first page from its components.
order: 2
---

Tangerina Forma is the npm package `@tangerina-io/forma`. This page goes from the install to a first
page built from its components.

## Requirements

The package is a set of Astro components, so it needs an Astro site: Astro 7.3.8 or later, on Node 22.19 or later. It
ships its source, `.astro`, `.ts`, `.css` and `.svg` files, and your site's build compiles them.

## Install

Add the package from npm:

```sh
npm install @tangerina-io/forma
```

Astro is a peer dependency: the package uses your site's own Astro, so install that first if the site has none yet.

## Add the font

The package's type is Inter, which it ships as a variable font. Astro loads it from the `fonts` setting of
`astro.config.mjs`, which the package exports:

```js
// @ts-check
import { defineConfig } from "astro/config";
import { fonts } from "@tangerina-io/forma/fonts.mjs";

export default defineConfig({
  fonts,
});
```

## Load the styles and the head

Every page imports `styles/global.css` once, and its head is `BaseHead`: the title and description, the social tags,
the font, the cascade layers and the reader's theme, before anything draws. A layout is the place for both, with
`SkipLink` first in the body and `Tooltip` last.

```astro
---
import "@tangerina-io/forma/styles/global.css";
import BaseHead from "@tangerina-io/forma/components/utility/BaseHead.astro";
import SkipLink from "@tangerina-io/forma/components/global/SkipLink.astro";
import Tooltip from "@tangerina-io/forma/components/global/Tooltip.astro";

const { title } = Astro.props;
---

<!doctype html>
<html lang="en">
  <head>
    <BaseHead
      siteName="Studio"
      siteDescription="What the studio makes."
      title={title}
    />
  </head>
  <body>
    <SkipLink />
    <main id="main">
      <slot />
    </main>
    <Tooltip />
  </body>
</html>
```

## Your first component

Import each component by its folder and name, and compose the page from them. A section is a `Section` with a
`ContentWrapper` inside, and the text and buttons inside that. A page opens with a `PageHeader`, its title and lead:

```astro
---
import Layout from "../layouts/Layout.astro";
import Section from "@tangerina-io/forma/components/wrapper/Section.astro";
import ContentWrapper from "@tangerina-io/forma/components/wrapper/ContentWrapper.astro";
import PageHeader from "@tangerina-io/forma/components/content/PageHeader.astro";
import ButtonWrapper from "@tangerina-io/forma/components/wrapper/ButtonWrapper.astro";
import Button from "@tangerina-io/forma/components/interactive/Button.astro";
---

<Layout title="Welcome">
  <Section>
    <ContentWrapper>
      <PageHeader
        heading="Welcome"
        text="A first page built from the package."
      />
      <ButtonWrapper>
        <Button element="link" href="/start">Get started</Button>
      </ButtonWrapper>
    </ContentWrapper>
  </Section>
</Layout>
```

Each component's page has examples to copy, and its properties are in the
[Components API Reference](/forma/api-references/components/overview/). Start with
[the components](/forma/foundations/components/), or the [tokens](/forma/foundations/overview/) the styles are
built on.

## Read LUMOS.md

The package comes with its rules, in `node_modules/@tangerina-io/forma/LUMOS.md`: how to compose a page, when a custom
component is worth it, and the checklists a new style and a new component must pass. Read it before you add a page, a
component or a style, and point your AI assistant to it too. The short version:

- Build a page from existing components. Create a component only when CSS or a script belongs to an element.
- Utility classes override one instance; a look that needs several of them together is a variant of the component.
- Every banner is a `Notice`; never use `title` for a tooltip.

## Use the skills

The package ships the skills an AI assistant follows for the bigger jobs, in
`node_modules/@tangerina-io/forma/.agents/skills/`, each a `SKILL.md` with the scripts it runs:

- `lumos-audit-props`
- `lumos-import-figma`
- `lumos-import-webflow`
- `lumos-scaling-graphic`
- `lumos-upgrade-version`

An assistant that reads `.claude/skills/` finds one through a link to its folder, so it stays up to date with the
package:

```sh
mkdir -p .claude/skills
ln -s ../../node_modules/@tangerina-io/forma/.agents/skills/lumos-audit-props .claude/skills/lumos-audit-props
```

Any other assistant can read a skill's `SKILL.md` directly: the instructions are Markdown and the scripts are Node.

## Update

Releases follow semantic versioning. A patch release fixes bugs, and a minor release adds a component, a property or an
icon. Either way, your site builds as before:

```sh
npm update @tangerina-io/forma
```

A major release renames or removes something, so your site's code may have to change. Read its release notes on the
[releases page](https://github.com/tangerina-io/forma/releases) on GitHub, then install it:

```sh
npm install @tangerina-io/forma@latest
```

A release can change how a component looks without a change to your code. Check your pages in the light and dark
themes after each update.
