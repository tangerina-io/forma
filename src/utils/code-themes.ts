import type { ThemeRegistration } from "shiki";
import githubLight from "shiki/themes/github-light-default.mjs";
import githubDark from "shiki/themes/github-dark-default.mjs";

/**
 * github-light-default's comment color reads at 4.43:1 on the light background, under the 4.5:1 that WCAG AA asks of
 * text. GitHub's own muted text color reads at 5.11:1. Every other token color of both themes passes.
 */
const COMMENT = "#6e7781";
const READABLE_COMMENT = "#656d76";

const light: ThemeRegistration = {
  ...githubLight,
  name: "github-light-readable",
  tokenColors: githubLight.tokenColors?.map((rule) =>
    rule.settings.foreground?.toLowerCase() === COMMENT
      ? {
          ...rule,
          settings: { ...rule.settings, foreground: READABLE_COMMENT },
        }
      : rule,
  ),
};

/**
 * The syntax colors of every code block: a light and a dark Shiki theme. Highlight with `defaultColor: false`, so each
 * token carries both colors and `Code`'s styles show the one of the block's theme. A site needs `shiki` installed to
 * import this file.
 */
export const CODE_THEMES = { light, dark: githubDark } as const;
