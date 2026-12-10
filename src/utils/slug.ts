/** How `slug` shapes a slug beyond its default. */
export type SlugOptions = {
  /** Keep a letter whose accent is dropped, `é` as `e`, rather than turning it into a dash. */
  foldAccents?: boolean;
  /** Longest slug, cut before its end's dashes are dropped. */
  maximumLength?: number;
};

/** Creates field-name and heading-anchor slugs. */
export function slug(
  text: string,
  { foldAccents = false, maximumLength }: SlugOptions = {},
): string {
  const letters = foldAccents
    ? text.normalize("NFKD").replace(/[̀-ͯ]/g, "")
    : text;
  const dashed = letters
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-");
  return (
    maximumLength === undefined ? dashed : dashed.slice(0, maximumLength)
  ).replace(/^-+|-+$/g, "");
}
