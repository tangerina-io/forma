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

By default a long date in US English, read in UTC, so a page shows the same date wherever it is built. `locale` and
`timeZone` change it, and `format`, the options of `Intl.DateTimeFormat`, writes a date no variant writes.

<!-- render: _examples/formatted-date/default.astro -->

<!-- code: _examples/formatted-date/default.astro -->

### Variants

`long-date`, the default, writes the month in full and `medium-date` in short, for a table. Each `-date-time` variant
adds the time and its zone. Their options are `DATE_FORMATS` in `utils/format.ts`, for code that formats a date
without the component.

<!-- render: _examples/formatted-date/variants.astro -->

<!-- code: _examples/formatted-date/variants.astro -->

## Accessibility and behavior

- The date is a `time` element whose `datetime` is the exact moment, for browsers, translators and search engines.
- An invalid `date` renders nothing, with a warning while the site runs in development.

## Guidelines

- Write dates with `FormattedDate`, never by hand, and with a variant rather than your own options, so every page writes
  them one way.
- Pass the reader's time zone only for a moment that has one, such as a renewal; a release date stays in UTC.

View the properties of `FormattedDate` in the [Components API Reference](/forma/api-references/components/utility/#formatteddate).
