/** Page metadata a site's layouts pass through to `BaseHead`. */
export interface SeoProps {
  /** Page title. The site name is appended. */
  title?: string;
  /** Page and social description. Defaults to the site's description. */
  description?: string;
  /** Social image. Defaults to `/og-image.png`. */
  image?: string;
  /** Open Graph type. */
  type?: "website" | "article";
  /** Override the site's hidden routes for this page's robots tag. */
  noindex?: boolean;
  /** Path of the page search engines should index instead, such as the latest version of an older page. */
  canonical?: string;
}

const normalize = (path: string) => `/${path.replace(/^\/+|\/+$/g, "")}`;

/**
 * Checks whether a route should be hidden from search: whether it is one of `routes`, surrounding slashes ignored.
 * Each site keeps its own list, so it is passed in.
 */
export function isNoindexRoute(pathname: string, routes: string[]): boolean {
  return routes.map(normalize).includes(normalize(pathname));
}

/**
 * The public path of a page. A build with `build.format: "file"` writes each page as `name.html` and Cloudflare serves
 * it at `/name`, so the `.html` (and a bare `/index`) is dropped.
 */
export function pagePath(pathname: string): string {
  return pathname.replace(/(\/index)?\.html$/, "") || "/";
}
