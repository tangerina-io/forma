import arrowUpRightIcon from "../assets/icons/arrow-up-right.svg?raw";

/**
 * Whether `href` takes the reader off the site at `site`: an email address or another domain. Components pass
 * `Astro.site`, the `site` each site's astro.config.mjs sets, so the package never needs to know which site it is in.
 */
export function isExternal(
  href: string | undefined,
  site: URL | string | undefined,
): boolean {
  if (!href) return false;
  if (href.startsWith("mailto:")) return true;
  if (!/^https?:\/\//.test(href)) return false;
  return new URL(href).host !== (site ? new URL(site).host : undefined);
}

/**
 * The arrow after a link that takes the reader off the site, as SVG markup, for HTML written as text, such as rendered
 * Markdown. It takes the inline look of `Icon`, whose styles any `Icon` on the page loads.
 */
export const externalMark = arrowUpRightIcon
  .trim()
  .replace(/>\s+</g, "><")
  .replace("<svg", '<svg class="icon inline" aria-hidden="true"');
