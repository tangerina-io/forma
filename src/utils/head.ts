/**
 * The cascade layers' order, which `BaseHead` writes inline before any stylesheet so every page's layers rank the
 * same. Astro hashes only the styles it bundles, so a site with a Content Security Policy hashes this one itself.
 */
export const LAYER_STYLE = "@layer base, patterns, components, utilities;";

/**
 * The script `BaseHead` runs inline before the first paint, which applies the theme saved in the cookie `cookie`, so a
 * page never flashes the other theme. Astro hashes only the scripts it bundles, so a site with a Content Security
 * Policy hashes this one itself; a change here changes the hash with it.
 */
export function themeScript(cookie: string): string {
  return `(() => {
  const theme = new RegExp("(?:^|; )${cookie}=(light|dark)(?:;|$)").exec(document.cookie)?.[1];
  const root = document.documentElement;
  if (theme && !/\\btheme-/.test(root.className)) root.classList.add("theme-" + theme);
})();`;
}
