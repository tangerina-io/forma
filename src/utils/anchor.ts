import linkIcon from "../assets/icons/link.svg?raw";
import { slug } from "./slug.ts";

const icon = linkIcon
  .trim()
  .replace(/>\s+</g, "><")
  .replace("<svg", '<svg class="heading-anchor_icon" aria-hidden="true"');

const stripTags = (html: string) => html.replace(/<[^>]+>/g, "").trim();

/** A heading's HTML as an id: its text, with each entity a word break. */
export function headingId(html: string): string {
  return slug(stripTags(html).replace(/&[^;\s]+;/g, " "));
}

/**
 * The link shown beside a heading on hover, to the element with `id`. `class` replaces the link's own class, for
 * prose that draws its anchors its own way; the icon keeps its size.
 */
export function anchorLink(
  id: string,
  html: string,
  options: { class?: string } = {},
): string {
  const label = stripTags(html).replace(/"/g, "&quot;");
  return `<a class="${options.class ?? "heading-anchor"}" href="#${id}" aria-label="Link to ${label}">${icon}</a>`;
}

/** Gives each h2 and h3 in `html` an id, unless it has one, and a link to it. */
export function anchorHeadings(html: string): string {
  return html.replace(
    /<(h[23])\b([^>]*)>([\s\S]*?)<\/\1>/g,
    (_, tag: string, attributes: string, inner: string) => {
      const own = attributes.match(/\sid="([^"]+)"/)?.[1];
      const id = own ?? headingId(inner);
      const named = own ? attributes : `${attributes} id="${id}"`;
      return `<${tag}${named}>${inner}${anchorLink(id, inner)}</${tag}>`;
    },
  );
}
