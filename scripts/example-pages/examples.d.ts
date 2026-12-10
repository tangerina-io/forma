/**
 * The examples the documentation draws, one per `render` marker of its pages, by their file's path inside docs/ without
 * `.astro`, a frame being a whole page: made by `scripts/examples-build.ts`.
 */
declare module "virtual:examples" {
  const examples: {
    path: string;
    frame: boolean;
    Example: (props: Record<string, unknown>) => unknown;
  }[];
  export default examples;
}

/**
 * What the token tables of the documentation draw (docs/_examples/TokenTable.astro): the tokens of each section of the
 * Styles API Reference and each theme's colors, read from the stylesheets by `scripts/examples-build.ts`.
 */
declare module "virtual:token-previews" {
  const tokenPreviews: import("../tokens.ts").TokenPreviews;
  export default tokenPreviews;
}
