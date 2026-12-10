---
title: DropOnceParameter
description: A script that takes a one-time parameter off the address once its news has shown.
order: 2
source: src/components/utility/DropOnceParameter.astro
---

```ts
import DropOnceParameter from "@tangerina-io/forma/components/utility/DropOnceParameter.astro";
```

## Examples

### News shown once

After a form creates a project, the page it leads to carries `?made` and shows a notice. Once the page loads,
`DropOnceParameter` takes `made` off the address, so a reload or a shared link does not show the notice again.

<!-- code: ../../examples/drop-once-parameter/news.astro -->

## Behavior

- It changes the address in place, with no new entry in the history and no reload.
- Put it once in the layout's `head`. A part that shows the news may first render inside `<noscript>`, and the script
  would go with it.
- Several copies may each drop their own `parameter`; `made` is the default.

## Guidelines

- Carry news in the address only when it is shown once, such as "The project was created." A state that stays belongs in
  the page.

View the properties of `DropOnceParameter` in the [Components API Reference](/forma/api-references/components/utility/#droponceparameter).
