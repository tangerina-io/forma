---
title: StepsTimeline
description: A few steps in order, each an icon, a title and a line of text.
order: 14
source: src/components/content/StepsTimeline.astro
---

```ts
import StepsTimeline from "@tangerina-io/forma/components/content/StepsTimeline.astro";
```

## Examples

### Three steps

Each step has an icon, its number, a title and a short text, and a line joins the steps. On a wide screen the steps run
side by side; on a narrow one they stack, the line running down. The last step's icon takes the headings' accent, as the
goal.

<!-- live-example: components/content/steps-timeline/steps -->

```astro
---
import StepsTimeline from "@tangerina-io/forma/components/content/StepsTimeline.astro";
import download from "@tangerina-io/forma/assets/icons/download.svg";
import puzzle from "@tangerina-io/forma/assets/icons/puzzle.svg";
import deformable from "@tangerina-io/forma/assets/icons/deformable.svg";
---

<StepsTimeline
  headingTag="h4"
  steps={[
    {
      icon: download,
      heading: "Download",
      text: "Get the plugin for your version of Blender or Maya.",
    },
    {
      icon: puzzle,
      heading: "Install",
      text: "Add it from the preferences, then restart.",
    },
    {
      icon: deformable,
      heading: "Simulate",
      text: "Press <strong>Play</strong> and watch the object bend.",
    },
  ]}
/>
```

## Guidelines

- Use `StepsTimeline` for three or four steps a reader takes in order, such as getting started with a product.
- For a longer procedure with code or pictures, write a numbered list in a `RichText` instead.
- Title each step with a verb. `stepLabel` changes the word before the number, for a site in another language.

## Accessibility

- The steps are an ordered list, so a screen reader counts them. The icons, line and "Step 1" label are hidden from it.
- Each title is a heading. Set `headingTag` to the level under the section's heading.

View the properties of `StepsTimeline` in the [Components API Reference](/forma/api-references/components/content/#stepstimeline).
