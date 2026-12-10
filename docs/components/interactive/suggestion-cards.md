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

<!-- render: _examples/suggestion-cards/questions.astro -->

<!-- code: _examples/suggestion-cards/questions.astro -->

### Acting on a pick

The cards do nothing on their own. Each one carries its words in `data-suggestion`, and the page's script acts on them,
here by filling the field.

<!-- render: _examples/suggestion-cards/pick.astro -->

<!-- code: _examples/suggestion-cards/pick.astro -->

## Guidelines

- Use suggestion cards beside an empty search or chat field, to show what it answers. Once the reader has typed, they
  have done their job.
- Write each card as the reader would: "How do I invite a member?". Keep it to one or two lines.

## Behavior

- The first cards show until the script picks, so nothing below them moves when it runs. The row stacks on a phone.

## Accessibility

- The cards are buttons in a list, which `label` names: "Suggested questions" by default.

View the properties of `SuggestionCards` in the [Components API Reference](/forma/api-references/components/interactive/#suggestioncards).
