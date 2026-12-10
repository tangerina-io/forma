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

After a form creates a license, the page it leads to carries `?made` and shows a notice. Once the page loads,
`DropOnceParameter` takes `made` off the address, so a reload or a shared link does not show the notice again.

<!-- example-source: components/utility/drop-once-parameter/news -->

```astro
---
import BaseHead from "@tangerina-io/forma/components/utility/BaseHead.astro";
import DropOnceParameter from "@tangerina-io/forma/components/utility/DropOnceParameter.astro";
import Notice from "@tangerina-io/forma/components/content/Notice.astro";

const made = Astro.url.searchParams.has("made");
---

<html lang="en">
  <head>
    <BaseHead
      siteName="Tangerina Account"
      siteDescription="Your subscriptions, licenses, devices and payments."
      title="Licenses"
    />
    <DropOnceParameter parameter="made" />
  </head>
  <body>
    <main id="main">
      <Notice render={made} tone="info">The license was created.</Notice>
    </main>
  </body>
</html>
```

## Behavior

- It changes the address in place, with no new entry in the history and no reload.
- Put it in the `head`. A part that shows the news may first render inside `<noscript>`, and the script would go with
  it.
- Several copies may each drop their own `parameter`; `made` is the default.

## Guidelines

- Carry news in the address only when it is shown once, such as "The license was created." A state that stays belongs in
  the page.

View the properties of `DropOnceParameter` in the [Components API Reference](/forma/api-references/components/utility/#droponceparameter).
