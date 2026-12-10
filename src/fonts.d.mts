import type { AstroUserConfig } from "astro";
import type { fontProviders } from "astro/config";

/** The `fonts` setting of every site's astro.config.mjs: Inter, as `--font-inter`. */
export declare const fonts: NonNullable<
  AstroUserConfig<
    never,
    never,
    [ReturnType<typeof fontProviders.local>]
  >["fonts"]
>;
