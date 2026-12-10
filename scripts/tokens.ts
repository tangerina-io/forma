/*
 * Reads the tokens of `src/styles/base.css` and the classes of `src/styles/utilities.css`, so the Styles API Reference
 * shows what the stylesheets hold, and never a copy that drifts from them.
 */

/** A custom property of the stylesheet. */
export interface Token {
  /** Its name, with the two dashes. */
  name: string;
  /** Its value, as written. */
  value: string;
  /** The comment over it, when it has one of its own. */
  description?: string;
  /** For a fluid size, the smallest and largest it takes in pixels, read from its `-min` and `-max` tokens. */
  fluid?: { min: number; max: number };
  /** For a `-min` or `-max` token, the fluid size it bounds. */
  bounds?: string;
}

/** A token as its preview's row shows it. */
export interface PreviewToken {
  /** Its name, with the two dashes. */
  name: string;
  /** Its value as a reader takes it in: a fluid size as its range in pixels. */
  value: string;
  /** The comment over it, when it has one of its own. */
  description?: string;
}

/** What the token preview of one section of a Foundations page draws. */
export interface TokenSection {
  /** The section's tokens, without a fluid size's `-min` and `-max`, which its value already names. */
  tokens: PreviewToken[];
  /** For the theme colors, each run of roles under its heading. */
  themes?: { heading: string; names: string[] }[];
  /** For the type styles, each style under its name, with its class and tokens. */
  styles?: { heading: string; className: string; tokens: PreviewToken[] }[];
}

/** What every token preview draws: each section by `<page>#<section>` (`color#swatches`), and each theme's colors. */
export interface TokenPreviews {
  /** Each section by its page and anchor. */
  sections: Record<string, TokenSection>;
  /** The light, dark and brand themes: each its name, its class and its value of every color role. */
  themes: {
    label: string;
    className: string;
    values: Record<string, string>;
  }[];
}

/** The tokens under one comment heading of the stylesheet, such as `Radius`. */
export interface TokenGroup {
  /** The heading, as written. */
  heading: string;
  /** The heading's own comment, when one follows it. */
  description?: string;
  /** Its tokens in order. */
  tokens: Token[];
}

/** The color tokens one theme sets, in the stylesheet's runs. */
export interface ThemeTokens {
  /** Each run of tokens between blank lines, such as the button's. */
  runs: { name: string; value: string }[][];
}

const blockOf = (css: string, selector: RegExp) => {
  const start = css.search(selector);
  if (start < 0) throw new Error(`base.css has no block ${selector}`);
  const open = css.indexOf("{", start);
  return css.slice(open + 1, css.indexOf("}", open));
};

const declaration = /^\s*(--[\w-]+)\s*:\s*([\s\S]+?);\s*$/;

/** The groups of tokens of the first `:root` block, under their comment headings. */
export const tokenGroups = (css: string): TokenGroup[] => {
  const lines = blockOf(css, /^:root \{/m).split("\n");
  const groups: TokenGroup[] = [];
  let comment: string | undefined;
  let previousBlank = true;

  for (let index = 0; index < lines.length; index++) {
    const line = lines[index]!.trim();
    if (!line) {
      previousBlank = true;
      continue;
    }
    if (line.startsWith("/*")) {
      let text = line;
      while (!text.includes("*/")) text += ` ${lines[++index]!.trim()}`;
      text = text
        .replace(/^\/\*\s*|\s*\*\/$/g, "")
        .replace(/\s+/g, " ")
        .trim();
      // A heading opens a run, after a blank line, and names it without a colon; any other comment says why about the
      // token under it.
      if (previousBlank && !text.includes(":") && !text.endsWith(".")) {
        groups.push({ heading: text, tokens: [] });
        comment = undefined;
      } else {
        comment = text;
      }
      previousBlank = false;
      continue;
    }
    const match = line.match(declaration);
    if (match) {
      const group =
        groups.at(-1) ??
        groups[groups.push({ heading: "Tokens", tokens: [] }) - 1]!;
      group.tokens.push({
        name: match[1]!,
        value: match[2]!.trim(),
        description: comment,
      });
      comment = undefined;
    }
    previousBlank = false;
  }

  const all = new Map(
    groups.flatMap((group) =>
      group.tokens.map((token) => [token.name, token] as const),
    ),
  );
  for (const token of all.values()) {
    const bound = token.name.match(/^(--[\w-]+)-(min|max)$/);
    if (bound && /clamp\(/.test(all.get(bound[1]!)?.value ?? ""))
      token.bounds = bound[1];
    const min = all.get(`${token.name}-min`);
    const max = all.get(`${token.name}-max`);
    if (min && max && /clamp\(/.test(token.value))
      token.fluid = { min: Number(min.value), max: Number(max.value) };
  }
  return groups;
};

/** The runs of color tokens of a theme's block, picked by its selector's first line, such as `.theme-dark,`. */
export const themeTokens = (css: string, selector: RegExp): ThemeTokens => ({
  runs: blockOf(css, selector)
    .split(/\n\s*\n/)
    .map((run) =>
      run
        .split("\n")
        .map((line) => line.match(declaration))
        .filter((match): match is RegExpMatchArray => match !== null)
        .map((match) => ({ name: match[1]!, value: match[2]!.trim() })),
    )
    .filter((run) => run.length > 0),
});

/** The light, dark and brand themes, each by the selector that opens its block. */
export const THEME_SELECTORS = {
  light: /^:root,\n\.theme-light,/m,
  dark: /^\.theme-dark,\n/m,
  brand: /^\.theme-brand \{/m,
} as const;

/** A value as a reader takes it in: a fluid size as its range in pixels, anything else as written. */
export const displayValue = (token: Token) =>
  token.fluid ? `${token.fluid.min}px to ${token.fluid.max}px` : token.value;

/** The tokens of one group, by its heading, kept to those `keep` takes. Throws for a heading the stylesheet lacks. */
export const groupTokens = (
  groups: TokenGroup[],
  heading: string,
  keep: (token: Token) => boolean = () => true,
) => {
  const group = groups.find((entry) => entry.heading === heading);
  if (!group) throw new Error(`base.css has no token group "${heading}"`);
  return group.tokens.filter(keep);
};

/** The utility classes of `src/styles/utilities.css` under each comment heading, such as `Gap`. */
export const utilityGroups = (css: string) => {
  const groups: { heading: string; classes: string[] }[] = [];
  for (const line of css.split("\n")) {
    const heading = line.match(/^\/\*\s*(.+?)\s*\*\/$/)?.[1];
    // A heading names its run without a colon; a comment that explains one class keeps the run it sits in.
    if (heading && !heading.includes(":")) {
      groups.push({ heading, classes: [] });
      continue;
    }
    const name = line.match(/^\.([\w-]+)\s*\{/)?.[1];
    if (!name) continue;
    if (groups.length === 0) groups.push({ heading: "Flex", classes: [] });
    groups.at(-1)!.classes.push(name);
  }
  return groups;
};
