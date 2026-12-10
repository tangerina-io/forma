---
title: RichText
description: Written HTML, such as a guide or legal terms, in the page's styles.
order: 5
source: src/components/typography/RichText.astro
---

```ts
import RichText from "@tangerina-io/forma/components/typography/RichText.astro";
```

## Examples

### Written HTML

Headings, paragraphs, lists, links and inline code, spaced and styled as the rest of the page. Inline code takes the
look of an inline `Code`.

<!-- live-example: components/typography/rich-text/default -->

```astro
---
import RichText from "@tangerina-io/forma/components/typography/RichText.astro";
---

<RichText maxWidth={52} anchors={false}>
  <h4>Before you start</h4>
  <p>A scene needs <strong>a ground</strong> and a <em>dynamic body</em>:</p>
  <ul>
    <li>Create a new object and pick a material.</li>
    <li>Press Play, or bake the scene to <code>.cache</code>.</li>
  </ul>
  <p>Read <a href="/get-started">the guide</a> for the rest.</p>
</RichText>
```

### A long document

`document` sets the scale and spacing of a long text, such as a guide or legal terms: smaller headings and more room
between them. Quotes and keys to press have their own look.

<!-- live-example: components/typography/rich-text/document -->

```astro
---
import RichText from "@tangerina-io/forma/components/typography/RichText.astro";
---

<RichText maxWidth={72} anchors={false} document>
  <h2>Your account</h2>
  <p>
    Keep your password, passkeys and backup codes safe. You are responsible for
    what happens in your account.
  </p>
  <h3>Devices</h3>
  <p>
    A license runs on one device at a time. Remove the old device before you
    sign in on a new one.
  </p>
  <p>
    Press <kbd>Ctrl+Shift+P</kbd> and choose <strong>Remove device</strong>.
  </p>
  <blockquote>
    <p>A device removed while offline frees its seat when its lease ends.</p>
  </blockquote>
  <h3>Your first scene</h3>
  <ol>
    <li>Create a new scene.</li>
    <li>Add a ground and one dynamic body.</li>
    <li>Press Play.</li>
  </ol>
</RichText>
```

### Tables

A table framed by `frameTables` from `utils/tables.ts` scrolls in its frame, with a shade on the edge that has more. On
a phone each row reads as a card.

<!-- live-example: components/typography/rich-text/tables -->

```astro
---
import RichText from "@tangerina-io/forma/components/typography/RichText.astro";
import { frameTables } from "@tangerina-io/forma/utils/tables.ts";

const settings = frameTables(
  "<table><thead><tr><th>Setting</th><th>Default</th><th>What it does</th></tr></thead><tbody><tr><td><code>substeps</code></td><td>8</td><td>Steps between two frames. More steps hold stiff materials steady.</td></tr><tr><td><code>max_iterations</code></td><td>50</td><td>Solver passes in a step, before it takes the best it has.</td></tr></tbody></table>",
  { label: "Scene settings" },
);
---

<RichText anchors={false} document>
  <h3>Scene settings</h3>
  <Fragment set:html={settings} />
</RichText>
```

## Guidelines

- Use rich text for HTML written as prose, such as a guide, a release note or legal terms, and for HTML from Markdown.
- Do not use it to lay out a page: sections, cards and buttons are their own components.
- Keep lines readable with `maxWidth`, about 72 characters for a document.

## Behavior and accessibility

- Each h2 and h3 gets an id and a link to it, named "Link to" and its text. Set `anchors={false}` for HTML whose
  headings bring their own links.
- The spacing of a `document` is weak, so a site's prose can change it, and a heading that names its own text style
  keeps it.
- The component draws nothing without content.

View the properties of `RichText` in the [Components API Reference](/forma/api-references/components/typography/#richtext).
