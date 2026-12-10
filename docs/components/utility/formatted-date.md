---
title: FormattedDate
description: A date written for the reader, in a time element.
order: 4
source: src/components/utility/FormattedDate.astro
---

```ts
import FormattedDate from "@tangerina-io/forma/components/utility/FormattedDate.astro";
```

## Examples

### Locales and formats

By default a long date in US English, read in UTC, so a page shows the same date wherever it is built. `locale`,
`timeZone` and `format`, the options of `Intl.DateTimeFormat`, change it.

<!-- render: _examples/formatted-date/default.astro -->

<!-- code: _examples/formatted-date/default.astro -->

## Accessibility and behavior

- The date is a `time` element whose `datetime` is the exact moment, for browsers, translators and search engines.
- An invalid `date` renders nothing, with a warning while the site runs in development.

## Guidelines

- Write dates with `FormattedDate`, never by hand, so every page writes them one way.
- Pass the reader's time zone only for a moment that has one, such as a renewal; a release date stays in UTC.

View the properties of `FormattedDate` in the [Components API Reference](/forma/api-references/components/utility/#formatteddate).
