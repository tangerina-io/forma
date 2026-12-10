// @ts-check
import { fontProviders } from "astro/config";

/**
 * The local font provider, but reading paths from this package's root instead of the site's, so a site's config can
 * name the font file inside the package. Astro names the font family after a hash of its config, so the path stays
 * the same text a site's own file had (`./src/assets/fonts/...`) and the generated family name does not change.
 */
function packageLocal() {
  const provider = fontProviders.local();
  const root = new URL("../", import.meta.url);
  return {
    name: provider.name,
    /** @param {Parameters<typeof provider.init>[0]} context */
    init: (context) => provider.init?.({ ...context, root }),
    /** @param {Parameters<typeof provider.resolveFont>[0]} options */
    resolveFont: (options) => provider.resolveFont(options),
  };
}

/**
 * The `fonts` setting of every site's astro.config.mjs: Inter, as `--font-inter`.
 * @type {NonNullable<import("astro").AstroUserConfig<never, never, [ReturnType<typeof fontProviders.local>]>["fonts"]>}
 */
export const fonts = [
  {
    name: "Inter",
    cssVariable: "--font-inter",
    provider: packageLocal(),
    options: {
      variants: [
        {
          weight: "100 900",
          style: "normal",
          src: ["./src/assets/fonts/inter-variable.woff2"],
        },
      ],
    },
  },
];
