import type { TokenPreviews } from "../tokens.ts";

declare global {
  /**
   * The tokens the token previews draw, and the previews the documentation asks for, one per `live-tokens`
   * placeholder: written into the build by `scripts/examples-build.ts`.
   */
  const __TOKEN_PREVIEWS__: TokenPreviews & {
    previews: { section: string; preview: string }[];
  };
}
