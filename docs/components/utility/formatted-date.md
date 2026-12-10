---
title: FormattedDate
description: A date written for the reader, in a time element.
order: 3
source: src/components/utility/FormattedDate.astro
---

```ts
import FormattedDate from "@tangerina-io/forma/components/utility/FormattedDate.astro";
```

## Examples

### Locales and formats

By default a long date in US English, read in UTC, so a page shows the same date wherever it is built. `locale`,
`timeZone` and `format`, the options of `Intl.DateTimeFormat`, change it.

<!-- live-example: components/utility/formatted-date/default -->

```astro
---
import FormattedDate from "@tangerina-io/forma/components/utility/FormattedDate.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";

const released = new Date("2026-11-28T14:30:00Z");
---

<div class="flex-vertical-nowrap gap-2">
  <Paragraph>Released <FormattedDate date={released} />.</Paragraph>
  <Paragraph>
    Lançado em <FormattedDate date={released} locale="pt-BR" />.
  </Paragraph>
  <Paragraph>
    Renews on <FormattedDate
      date={released}
      timeZone="America/Sao_Paulo"
      format={{ dateStyle: "medium", timeStyle: "short" }}
    />.
  </Paragraph>
</div>
```

## Accessibility and behavior

- The date is a `time` element whose `datetime` is the exact moment, for browsers, translators and search engines.
- An invalid `date` renders nothing, with a warning while the site runs in development.

## Guidelines

- Write dates with `FormattedDate`, never by hand, so every page writes them one way.
- Pass the reader's time zone only for a moment that has one, such as a renewal; a release date stays in UTC.

View the properties of `FormattedDate` in the [Components API Reference](/forma/api-references/components/utility/#formatteddate).
