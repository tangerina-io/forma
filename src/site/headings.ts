/** A heading of a page, as the table of contents lists it. */
export interface PageHeading {
  /** Heading level, 2 for an h2. */
  depth: number;
  /** The heading's id. */
  slug: string;
  /** The heading's text. */
  text: string;
}

/** Wraps a live sample, so the headings inside it, such as a Card's title, stay out of the page's contents. */
export const SAMPLE_START = "<!--sample-->";
/** Ends what `SAMPLE_START` began. */
export const SAMPLE_END = "<!--/sample-->";

const entities: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
};

const decode = (text: string) =>
  text.replace(/&(#x?[0-9a-f]+|\w+);/gi, (whole, name: string) => {
    if (name.startsWith("#x") || name.startsWith("#X"))
      return String.fromCodePoint(parseInt(name.slice(2), 16));
    if (name.startsWith("#"))
      return String.fromCodePoint(Number(name.slice(1)));
    return entities[name.toLowerCase()] ?? whole;
  });

/**
 * The h2 and h3 of a page's rendered body that carry an id, in order. Headings of a live sample are left out, and so
 * is a heading without an id, which nothing could link to.
 */
export const pageHeadings = (html: string): PageHeading[] => {
  const body = html.replace(
    new RegExp(`${SAMPLE_START}[\\s\\S]*?${SAMPLE_END}`, "g"),
    "",
  );
  return [...body.matchAll(/<h([23])\b([^>]*)>([\s\S]*?)<\/h\1>/g)].flatMap(
    ([, depth, attributes, inner]) => {
      const slug = attributes!.match(/\sid="([^"]+)"/)?.[1];
      const text = decode(inner!.replace(/<[^>]+>/g, ""))
        .replace(/\s+/g, " ")
        .trim();
      return slug && text ? [{ depth: Number(depth), slug, text }] : [];
    },
  );
};
