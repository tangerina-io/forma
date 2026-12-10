import { SITE_LOCALE } from "../consts.ts";

/** `count` with `singular` for one and `plural` for any other number, as `1 result` or `1,200 results`. */
export function countOf(
  count: number,
  singular: string,
  plural: string,
): string {
  return `${count.toLocaleString(SITE_LOCALE)} ${count === 1 ? singular : plural}`;
}

/**
 * The ways a page writes a date, by name, so every page that shows one writes it alike: `long-date` as
 * `November 28, 2026`, `medium-date` as `Nov 28, 2026`, and each `-date-time` with the time and its zone after it, as
 * `November 28, 2026 at 2:30 PM UTC`. `FormattedDate` takes the name as its `variant`.
 */
export const DATE_FORMATS = {
  "long-date": { dateStyle: "long" },
  "medium-date": { dateStyle: "medium" },
  "long-date-time": {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  },
  "medium-date-time": {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  },
} satisfies Record<string, Intl.DateTimeFormatOptions>;

/** A day in UTC, as lists and sentences write it: `Nov 2, 2026`, never broken. */
export function formatDay(iso: string): string {
  // Every space is a no-break space, so a line never breaks inside a date.
  return new Intl.DateTimeFormat(SITE_LOCALE, {
    dateStyle: "medium",
    timeZone: "UTC",
  })
    .format(new Date(iso))
    .replace(/ /g, "\u00a0");
}
