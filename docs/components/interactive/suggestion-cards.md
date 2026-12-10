---
title: SuggestionCards
description: A few cards of words to pick from, such as questions to ask.
order: 12
source: src/components/interactive/SuggestionCards.astro
---

```ts
import SuggestionCards from "@tangerina-io/forma/components/interactive/SuggestionCards.astro";
```

## Examples

### Questions

Each card holds its words under a short label, such as a question under its topic. `shown` cards show at a time, 3 by
default, picked at random as the page opens.

<!-- live-example: components/interactive/suggestion-cards/questions -->

```astro
---
import SuggestionCards from "@tangerina-io/forma/components/interactive/SuggestionCards.astro";
---

<SuggestionCards
  items={[
    { label: "Engine", text: "How do I make an object break apart?" },
    { label: "Blender", text: "How do I bake a simulation?" },
    { label: "Maya", text: "How do I install the plugin?" },
    { label: "Rust", text: "How do I step a scene?" },
    { label: "Licensing", text: "Can I use a subscription offline?" },
  ]}
/>
```

### Acting on a pick

The cards do nothing on their own. Each one carries its words in `data-suggestion`, and the page's script acts on them,
here by filling the field.

<!-- live-example: components/interactive/suggestion-cards/pick -->

```astro
---
import SuggestionCards from "@tangerina-io/forma/components/interactive/SuggestionCards.astro";
import Input from "@tangerina-io/forma/components/form/Input.astro";
---

<div class="flex-vertical-nowrap align-items-stretch gap-5" id="ask-sample">
  <SuggestionCards
    shown={2}
    label="Suggested searches"
    items={[
      { text: "Glass preset" },
      { text: "Bake to disk" },
      { text: "Offline license" },
      { text: "Smooth skin" },
    ]}
  />
  <Input variant="search" label="Search the documentation" name="topic" />
</div>

<script>
  const root = document.getElementById("ask-sample");
  const field = root?.querySelector("input");

  root?.addEventListener("click", (event) => {
    const card = (event.target as Element).closest<HTMLElement>(
      "[data-suggestion]",
    );
    if (!card || !field) return;
    field.value = card.dataset.suggestion ?? "";
    field.dispatchEvent(new Event("input", { bubbles: true }));
    field.focus();
  });
</script>
```

## Guidelines

- Use suggestion cards beside an empty search or chat field, to show what it answers. Once the reader has typed, they
  have done their job.
- Write each card as the reader would: "How do I bake a simulation?". Keep it to one or two lines.

## Behavior

- The first cards show until the script picks, so nothing below them moves when it runs. The row stacks on a phone.

## Accessibility

- The cards are buttons in a list, which `label` names: "Suggested questions" by default.

View the properties of `SuggestionCards` in the [Components API Reference](/forma/api-references/components/interactive/#suggestioncards).
