/**
 * The examples the documentation draws, one per file a `live-example` or `live-frame` placeholder names, a frame being
 * a whole page: made by `scripts/examples-build.ts`.
 */
declare module "virtual:examples" {
  const examples: {
    name: string;
    frame: boolean;
    Example: (props: Record<string, unknown>) => unknown;
  }[];
  export default examples;
}
