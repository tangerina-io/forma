/*
 * The Styles API Reference: the custom properties of `src/styles/base.css` and the classes of `patterns.css`,
 * `utilities.css` and `base.css`, on one page per Foundations and Patterns page of the documentation, grouped as those
 * pages group them. The values come from the stylesheets through `tokens.ts`; only the grouping and the words over each
 * group are written here. A token or a class no group takes stops the generator, so a new one never goes unlisted.
 */
import { existsSync, readFileSync } from "node:fs";
import { COMPONENTS, componentReferenceHref } from "./catalog.ts";
import {
  anchor,
  code,
  frontMatter,
  heading,
  label,
  page,
  prose,
  table,
  type ReferencePage,
} from "./markdown.ts";
import {
  displayValue,
  groupTokens,
  THEME_SELECTORS,
  themeTokens,
  tokenGroups,
  utilityGroups,
  type PreviewToken,
  type Token,
  type TokenPreviews,
  type TokenSection,
} from "./tokens.ts";

/** Where the reference's pages are served on the Help site. */
const BASE = "/forma/api-references/styles";

/** One group of a page: a heading, the words under it, and its tokens or classes. */
interface Group {
  heading: string;
  text?: string;
  /** Tokens of `base.css`, each a row of name, value and description. */
  tokens?: Token[];
  /** Classes, each a row of name, what it sets when it is one flat rule, and description. */
  classes?: { name: string; sets?: string; description?: string }[];
  /** Theme colors: each role with its value in each theme. */
  themes?: string[];
  /** Groups under this one, as h3. */
  groups?: Group[];
  /** The components that draw the group's classes, named in its text or the page's intro; each links back to it. */
  drawnBy?: string[];
  /** For a type style, its class, such as `text-style-h1`, which its token preview draws a line in. */
  className?: string;
}

/** One page of the reference. */
interface StylePage {
  name: string;
  title: string;
  description: string;
  intro: string;
  source: string;
  groups: Group[];
  /** The components that draw the page's classes, named in its intro; each links back to the page. */
  drawnBy?: string[];
}

/** A link from a component's entry to the part of this reference whose classes it draws. */
export interface StyleLink {
  text: string;
  href: string;
}

const read = (file: string) => readFileSync(`src/styles/${file}`, "utf8");

/** Throws for a missing group, so a renamed heading in a stylesheet fails here and not as an empty table. */
const nonEmpty = <T>(items: T[], what: string) => {
  if (items.length === 0) throw new Error(`${what} is empty`);
  return items;
};

/**
 * Each class of a stylesheet, in order, with the comment over the first rule that starts with it when that comment says
 * something about it: a heading that only names a run of rules, such as `Flex`, says nothing.
 */
const classComments = (css: string) => {
  const comments = new Map<string, string | undefined>();
  const lines = css.split("\n");
  let comment: string | undefined;
  for (let index = 0; index < lines.length; index++) {
    const line = lines[index]!;
    if (line.startsWith("/*")) {
      let text = line;
      while (!text.includes("*/")) text += ` ${lines[++index]!.trim()}`;
      text = text
        .replace(/^\/\*\s*|\s*\*\/$/g, "")
        .replace(/\s+/g, " ")
        .trim();
      comment = /[.:]/.test(text) ? text : undefined;
      continue;
    }
    const name = line.match(/^\.([\w-]+)(?=[\s{,:.>[])/)?.[1];
    if (name && !comments.has(name)) comments.set(name, comment);
    if (line.trim()) comment = undefined;
  }
  return comments;
};

/** Every class a stylesheet names in a selector, nested ones too, such as `&.densities`. */
const selectorClasses = (css: string) => {
  const text = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const found = new Set<string>();
  let start = 0;
  for (let index = 0; index < text.length; index++) {
    const character = text[index];
    if (character === "{") {
      const selector = text.slice(start, index).trim();
      if (!selector.startsWith("@"))
        for (const match of selector.matchAll(/\.(-?[_a-zA-Z][\w-]*)/g))
          found.add(match[1]!);
      start = index + 1;
    } else if (character === "}" || character === ";") start = index + 1;
  }
  return found;
};

/** The declarations of a flat rule for exactly `.name`, on one line. */
const declarations = (css: string, name: string) => {
  const body = css.match(new RegExp(`^\\.${name}\\s*\\{([^{}]*)\\}`, "m"))?.[1];
  return body
    ?.split(";")
    .map((declaration) => declaration.replace(/\s+/g, " ").trim())
    .filter(Boolean)
    .join("; ");
};

const pages = (): StylePage[] => {
  const base = read("base.css");
  const patterns = read("patterns.css");
  const groups = tokenGroups(base);
  const tokens = (heading: string, keep?: (token: Token) => boolean) =>
    nonEmpty(groupTokens(groups, heading, keep), `The token group ${heading}`);
  const light = themeTokens(base, THEME_SELECTORS.light);
  const named = selectorClasses(patterns);
  // Written here rather than read from the stylesheet's comments, which say why a rule is as it is, for whoever
  // changes it.
  const patternClasses = (entries: [name: string, description: string][]) =>
    entries.map(([name, description]) => {
      if (!named.has(name))
        throw new Error(`patterns.css has no class ${name}`);
      return { name, description };
    });

  const isSection = (name: string) => name.startsWith("--section-space-");
  const spacing = tokens("Spacing");
  const borders = tokens("Borders & focus");
  const motion = [...tokens("Hover motion"), ...tokens("Opening motion")];
  const primitives = tokens("Typography primitives");
  const styleTokens = tokens("Typography styles");
  const typeStyles = [
    ["display", "Display"],
    ["h1", "Heading 1"],
    ["h2", "Heading 2"],
    ["h3", "Heading 3"],
    ["h4", "Heading 4"],
    ["h5", "Heading 5"],
    ["h6", "Heading 6"],
    ["text-large", "Large"],
    ["text-main", "Main"],
    ["text-small", "Small"],
  ];
  const styleClass = (token: string) =>
    `text-style-${token.replace(/^text-/, "")}`;

  const themeRuns = [
    [
      "Surfaces and text",
      "The backgrounds from the page to a raised box; the text and the faded text; the borders; the notices' backgrounds; and the indicator, the color of the marks a picture draws over what it shows, such as a dashed line around a space.",
    ],
    [
      "Selection",
      "Text the reader selects takes the theme's text and background, swapped.",
    ],
    ["Primary button", "The filled button, at rest and under the pointer."],
    ["Secondary button", "The outlined button, at rest and under the pointer."],
    [
      "Links",
      "An underlined link, in the text color, and the faded link of a navigation part.",
    ],
  ];
  if (light.runs.length !== themeRuns.length)
    throw new Error(
      `base.css sets ${light.runs.length} runs of theme colors, and scripts/style-reference.ts names ${themeRuns.length}`,
    );

  return [
    {
      name: "color",
      title: "Color",
      description:
        "The swatches of the palette, the theme classes, and the color each theme gives each role.",
      intro:
        "The swatches and the color roles of `base.css`. A component names a role, never a swatch, and the theme around it picks the color.",
      source: "src/styles/base.css",
      groups: [
        {
          heading: "Swatches",
          text: "Use a swatch only to define a theme's roles. Everywhere else, use a role.",
          tokens: tokens("Swatches"),
        },
        {
          heading: "Theme classes",
          text: "A class sets a theme for an element and everything in it. Without one, a page follows the reader's system setting.",
          classes: [
            { name: "theme-light", description: "The light theme." },
            { name: "theme-dark", description: "The dark theme." },
            { name: "theme-brand", description: "The brand theme." },
            {
              name: "theme-invert",
              description:
                "The other of light and dark, for a box that should stand out from the page around it.",
            },
          ],
        },
        {
          heading: "Theme colors",
          text: "Each role with its value in each theme. `currentcolor` in a value is the text color around it, so a faded text or a hover shade follows the text it sits in.",
          groups: themeRuns.map(([runHeading, text], index) => ({
            heading: runHeading!,
            text,
            themes: light.runs[index]!.map(({ name }) => name),
          })),
        },
      ],
    },
    {
      name: "typography",
      title: "Typography",
      description:
        "The font families and weights, letter spacing, line heights and the tokens and class of each type style.",
      intro:
        "The type tokens of `base.css`. A size is written as its range: the first number at 320 pixels wide, the second from 1440.",
      source: "src/styles/base.css",
      groups: [
        {
          heading: "Families and weights",
          text: "Code takes the system's monospaced font. Three weights: regular for text, medium for headings and bold for emphasis.",
          tokens: primitives,
        },
        {
          heading: "Letter spacing",
          text: "Headings are set tight; text keeps the font's own spacing.",
          tokens: tokens("Letter spacing"),
        },
        {
          heading: "Line height",
          text: "Large headings sit close; reading text gets room between its lines.",
          tokens: tokens("Line height"),
        },
        {
          heading: "Type styles",
          text: "Each style, largest first, with its class and its tokens. The headings `h1` to `h6` take their style by default.",
          groups: typeStyles.map(([token, name]) => ({
            heading: name!,
            text: `The class ${code(styleClass(token!))}.`,
            className: styleClass(token!),
            tokens: nonEmpty(
              styleTokens.filter(
                (entry) =>
                  entry.name === `--${token}` ||
                  entry.name.startsWith(`--${token}-`),
              ),
              `The type style ${token}`,
            ),
          })),
        },
      ],
    },
    {
      name: "spacing",
      title: "Spacing",
      description:
        "The steps of space, the section spaces, the page's margins and widths, the fluid scale and the sizes of controls.",
      intro:
        "The spacing tokens of `base.css`. Most are fluid: they grow with the window, between the two widths of the fluid scale. A fluid size is written as its range in pixels, at 320 pixels wide and from 1440.",
      source: "src/styles/base.css",
      groups: [
        {
          heading: "Space",
          text: "Eight steps, from a label's gap to the space above a heading. The utilities such as `gap-4` and `padding-6` name the same steps.",
          tokens: spacing.filter(
            (token) => !isSection(token.name) && !isSection(token.bounds ?? ""),
          ),
        },
        {
          heading: "Section space",
          text: "The room above and below a `Section`, picked with its `paddingTop` and `paddingBottom`. The nav overlap clears a bar fixed over the first section.",
          tokens: spacing.filter(
            (token) => isSection(token.name) || isSection(token.bounds ?? ""),
          ),
        },
        {
          heading: "Page layout",
          text: "The margin at the page's sides, the gutter between columns, and the widest a container, a form or a column of reading text grows.",
          tokens: [...tokens("Site layout"), ...tokens("Max width")],
        },
        {
          heading: "Fluid scale",
          text: "The window widths, in pixels, between which every fluid size grows. At the first it takes its smallest, from the second its largest.",
          tokens: tokens("Fluid scale range"),
        },
        {
          heading: "Control sizes",
          text: "The heights of the controls and bars, and the smallest target a finger can hit. A button and a one-line field share one height, set by their text size.",
          tokens: [
            ...tokens("Field", (token) => token.name !== "--disabled-opacity"),
            ...tokens("Nav"),
          ],
        },
      ],
    },
    {
      name: "radius",
      title: "Radius",
      description: "The six radii, and the widths of borders and focus rings.",
      intro:
        "The corner and border tokens of `base.css`. The utilities `radius-small`, `radius-large` and `radius-round` set the radii on plain elements.",
      source: "src/styles/base.css",
      groups: [
        {
          heading: "Radius",
          text: "Six radii, from a highlight in a line of text to a round button.",
          tokens: tokens("Radius"),
        },
        {
          heading: "Borders and focus",
          text: "One hairline for every border and a thicker line for the item a set singles out. A control that takes keyboard focus shows a ring, drawn a little outside it.",
          tokens: borders,
        },
      ],
    },
    {
      name: "motion-and-elevation",
      title: "Motion and elevation",
      description:
        "The durations and curves of hovers and openings, the shadow of a floating panel, the opacity of a disabled control, and the class that fades a control's icon.",
      intro:
        "The motion, shadow and opacity tokens of `base.css`, and the `faded-icon` class of `patterns.css`. When the reader asks the system for less motion, every transition ends at once.",
      source: "src/styles/base.css",
      groups: [
        {
          heading: "Motion",
          text: "A hover and an opening take the same short time and curve, so the site moves alike.",
          tokens: motion,
        },
        {
          heading: "Elevation",
          text: "Only a panel that floats over the page, such as a menu or a dialog, casts a shadow.",
          tokens: tokens("Shadow"),
        },
        {
          heading: "Disabled",
          text: "A disabled control's label and frame fade together.",
          tokens: tokens(
            "Field",
            (token) => token.name === "--disabled-opacity",
          ),
        },
        {
          heading: "Faded icon",
          text: "An icon in a control drawn in the text color and faded whole, full color when the control is chosen or under the pointer.",
          classes: patternClasses([
            [
              "faded-icon",
              "On a control, such as a tab or a toolbar button: fades the `Icon` directly inside it, full color when `aria-selected` or `aria-pressed` is true or under the pointer, unless turned off. The control sets `--_icon-opacity: 1` for any other state.",
            ],
          ]),
        },
      ],
    },
    {
      name: "links",
      title: "Links",
      description:
        "The classes of an underlined link and of the faded link of a navigation part.",
      intro:
        "The link classes of `patterns.css`. The components draw them; put one on plain HTML only for a link no component fits. Their colors are the link roles of the Color page.",
      source: "src/styles/patterns.css",
      groups: [
        {
          heading: "Underlined link",
          text: '`TextLink`, `Button` with `variant="link"`, `FileList`, `data-table-link` and `data-table-action` draw it. A link with no class, such as one written in Markdown, is underlined too.',
          drawnBy: ["TextLink", "Button", "FileList"],
          classes: patternClasses([
            [
              "underlined-link",
              "Every link an author writes, in a sentence or alone, with or without an icon: in the link color and underlined. It does not change under the pointer.",
            ],
          ]),
        },
        {
          heading: "Faded link",
          text: '`NavLink`, `SidebarNav`, `TableOfContents`, `Breadcrumbs`, `Footer` and the View all results link of `SearchDialog` draw it. It works only inside a `nav`, the footer, the table of contents or the search box, so a navigation list a site builds sits in `<nav aria-label="…">`.',
          drawnBy: [
            "NavLink",
            "SidebarNav",
            "TableOfContents",
            "Breadcrumbs",
            "Footer",
            "SearchDialog",
          ],
          classes: patternClasses([
            [
              "faded-link",
              "A link of a navigation part: faded, with no underline. The page shown (`aria-current`) is in full color and medium weight; focus and the pointer turn the text and its icon full color.",
            ],
          ]),
        },
      ],
    },
    {
      name: "fields",
      title: "Fields",
      description:
        "The classes of a form field, a highlighted field and the chips a reader puts in.",
      intro:
        "The field classes of `patterns.css`. The form components draw them. Put them on plain HTML only for a field no component fits.",
      source: "src/styles/patterns.css",
      groups: [
        {
          heading: "Form field",
          text: '`field` stacks a `field-label` over a `field-control`, a gray fill in a thin border. `aria-invalid="true"` turns the border red. `Input`, `Select`, `Textarea`, `InputList`, `PictureField`, `Range` and `FileField` draw it.',
          drawnBy: [
            "Input",
            "Select",
            "Textarea",
            "InputList",
            "PictureField",
            "Range",
            "FileField",
          ],
          classes: patternClasses([
            ["field", "A field: its label over its control."],
            ["field-label", "The field's label."],
            [
              "field-star",
              "The mark of a required field, in the faded text color.",
            ],
            [
              "field-control",
              "The input, select or text area: a gray fill in a thin border, lighter under the pointer, with a border in the text's color on focus.",
            ],
          ]),
        },
        {
          heading: "Highlighted field",
          text: "`field-box` holds a bare `field-box-input` and its icons in a gray box with no border, for a field that leads its page. `Input`, `ChatComposer` and `SearchDialog` draw it.",
          drawnBy: ["Input", "ChatComposer", "SearchDialog"],
          classes: patternClasses([
            [
              "field-box",
              "The highlighted field: a gray box with no border that holds a bare input and its icons, for a field that leads its page, such as a search.",
            ],
            ["field-box-input", "The bare input inside a `field-box`."],
            [
              "field-icon-button",
              "A small icon button inside a field or a row, such as clear, show password or remove.",
            ],
            [
              "field-clear",
              "A clear button, shown only while the field before it holds text.",
            ],
          ]),
        },
        {
          heading: "Chips",
          text: "`input-chip` is a value the reader put in, such as a file to send. A `field-icon-button` at its end removes it. `MessageThread` and `SearchDialog` draw it.",
          drawnBy: ["MessageThread", "SearchDialog"],
          classes: patternClasses([
            [
              "input-chip",
              "A value the reader put in, such as a file to send, as a gray tag.",
            ],
          ]),
        },
      ],
    },
    {
      name: "menus",
      title: "Menus",
      description:
        "The classes of a menu's rows and of the panel a script opens.",
      intro:
        "The menu classes of `patterns.css`. `UserMenu` and `SearchPager` draw their rows with them, and a menu a site opens itself can use them too.",
      source: "src/styles/patterns.css",
      drawnBy: ["UserMenu", "SearchPager"],
      groups: [
        {
          heading: "Menu rows",
          text: "`menu-list` holds `menu-item` rows. The row for the current page carries `aria-current`.",
          classes: patternClasses([
            ["menu-list", "The rows of a menu."],
            [
              "menu-item",
              "One row: an optional mark, a title and a line of text. It lights under the pointer.",
            ],
            [
              "menu-item-mark",
              "The row's mark, beside its title and its text.",
            ],
            ["menu-item-title", "The row's title, in medium weight."],
            [
              "menu-item-text",
              "The row's line of text, faded. Without a mark, it goes under the title.",
            ],
          ]),
        },
        {
          heading: "Menu panel",
          text: "A panel that a script opens, as `bindMenu` does, is a `menu-panel`. It shows while the element around it has the class `open`.",
          classes: patternClasses([
            [
              "menu-panel",
              "A menu's floating panel, hidden until the element around it has the class `open`.",
            ],
            ["open", "Shows the `menu-panel` inside the element that has it."],
          ]),
        },
      ],
    },
    {
      name: "surfaces",
      title: "Surfaces",
      description: "The classes of a card's look on a plain box.",
      intro:
        "The surface classes of `patterns.css`, for a box that cannot be a `Card`, such as a price card or a message.",
      source: "src/styles/patterns.css",
      groups: [
        {
          heading: "Filled, brand and outlined",
          text: "`brand-surface` adds the brand's warm fill on top of `filled-surface`. `Card`, `CallToAction`, `PricingPlan`, `StepsTimeline` and `MessageThread` draw `filled-surface`; `EmptyState`, `PageSequence` and `MessageThread` draw `outlined-frame`.",
          drawnBy: [
            "Card",
            "CallToAction",
            "PricingPlan",
            "StepsTimeline",
            "MessageThread",
            "EmptyState",
            "PageSequence",
          ],
          classes: patternClasses([
            ["filled-surface", "The card's fill, corners and room."],
            [
              "brand-surface",
              "The brand's warm fill, on top of `filled-surface`.",
            ],
            ["outlined-frame", "A border with the card's corners and no fill."],
          ]),
        },
      ],
    },
    {
      name: "tables",
      title: "Tables",
      description:
        "The classes of a frame for wide tables and of rows that fold into lines.",
      intro:
        "The table classes of `patterns.css`. `data-table` reads its own width, not the screen's.",
      source: "src/styles/patterns.css",
      groups: [
        {
          heading: "Table frame",
          text: "Puts a table in an outlined frame and scrolls it sideways when its columns outgrow the frame.",
          classes: patternClasses([
            [
              "table-frame",
              "A table in an outlined frame, scrolled sideways when its columns outgrow it.",
            ],
          ]),
        },
        {
          heading: "Data table",
          text: "One-line cells, each row folded into lines of text when the table is narrow. Only a row's name is its link, `data-table-link`, so the row's other cells stay free for actions and for text to select; a row may end in `data-table-actions`. `medium` beside `data-table-lead` sets the lead in medium weight, for a row with no link whose lead names it.",
          classes: patternClasses([
            [
              "data-table",
              "A table of one-line cells. When the table is narrow, each row folds into lines of text.",
            ],
            [
              "data-table-link",
              "The link that names its row, in the lead cell: underlined like any link an author writes, in medium weight. Only the name is the link, not the row.",
            ],
            ["data-table-lead", "The cell that leads the row."],
            [
              "medium",
              "Beside `data-table-lead`, sets the lead in medium weight, for a row with no link whose lead names it.",
            ],
            [
              "data-table-first",
              "A cell that stays on the lead's line when the row folds, such as a number or a status. The other cells go below it.",
            ],
            [
              "data-table-dot",
              "Sets a cell apart with a dot when the row folds.",
            ],
            [
              "data-table-actions",
              "The cell that ends the row, with its links or buttons.",
            ],
            [
              "data-table-action",
              "A link or button in a row, underlined like any link an author writes.",
            ],
            [
              "data-table-action-list",
              "Several links or buttons in one actions cell, side by side, a form round a button included.",
            ],
          ]),
        },
      ],
    },
    {
      name: "text",
      title: "Text",
      description:
        "The classes of headings and text, a heading's accent and anchor, keys, and a price on one baseline.",
      intro:
        "The text classes of `patterns.css`. The utilities `truncate` and `line-clamp-2` to `line-clamp-4` cut text off at one line or a few.",
      source: "src/styles/patterns.css",
      groups: [
        {
          heading: "Headings and text",
          text: "`Heading`, `Paragraph` and `RichText` draw these classes. A heading's anchor links to it.",
          drawnBy: ["Heading", "Paragraph", "RichText"],
          classes: patternClasses([
            [
              "heading",
              "A heading's room above and below and its widest width, from its type style.",
            ],
            [
              "text",
              "A paragraph's room above and below and its widest width, from its type style.",
            ],
            [
              "heading-anchor",
              "The link beside a heading that points to it, shown under the pointer.",
            ],
          ]),
        },
        {
          heading: "Keys",
          text: "`Key` draws these classes. In `RichText`, a `kbd` written in the HTML takes the same look: one that holds no other `kbd` is a key, and one that holds keys is a combination.",
          drawnBy: ["Key"],
          classes: patternClasses([
            ["key", "A key to press, as a keycap in the text's own color."],
            [
              "subtle",
              "With `key` or `key-combo`, the keys as faded text with no box, for a hint beside a control, such as a search field's shortcut.",
            ],
            [
              "key-combo",
              "Keys pressed together, a keycap each, joined by a plain `+`. It breaks between its keys only when it is longer than a line. A `span` round each key and the `+` after it, as `Key` writes them, keeps the `+` at the end of the line.",
            ],
          ]),
        },
        {
          heading: "Accent and prices",
          text: "`heading-accent` sets a heading's `strong` words on yellow tiles. `price-row` sets an amount and its terms on one baseline; `PricingPlan` draws it.",
          drawnBy: ["PricingPlan"],
          classes: patternClasses([
            [
              "heading-accent",
              "Sets a heading's `strong` words on yellow tiles, in italic.",
            ],
            [
              "price-row",
              "An amount with its terms, such as `per month`, on one baseline. Terms too long for the line wrap under the amount.",
            ],
          ]),
        },
      ],
    },
    {
      name: "layout",
      title: "Layout",
      description:
        "The classes of sections, flex and grid layouts, and the helpers for margins, covers, display and media.",
      intro:
        "The layout classes of `patterns.css`. `Section` and `ButtonWrapper` draw the first three. Use the others for plain HTML inside a custom component.",
      source: "src/styles/patterns.css",
      groups: [
        {
          heading: "Sections",
          drawnBy: ["Section", "ButtonWrapper"],
          classes: patternClasses([
            [
              "section",
              "A band of the page in its theme's colors, with the medium section space above and below.",
            ],
            [
              "container",
              "The column inside a section: the site's width, at most the main width.",
            ],
            [
              "button-wrapper",
              "A row of buttons that wraps on narrow screens.",
            ],
            [
              "page-end-large",
              "On a page's main element, ends its last section in the large section space. A section's own `paddingBottom` still wins, except the default `medium`.",
            ],
          ]),
        },
        {
          heading: "Flex",
          text: "A flex row or column, aligned by an `alignment-start`, `alignment-center` or `alignment-end` class on it or around it.",
          classes: patternClasses([
            ["flex-horizontal-wrap", "A flex row that wraps."],
            ["flex-horizontal-nowrap", "A flex row on one line."],
            ["flex-vertical-wrap", "A flex column that wraps."],
            ["flex-vertical-nowrap", "A flex column."],
          ]),
        },
        {
          heading: "Grid",
          text: "As many columns as fit, up to twelve, each at least 8rem wide.",
          classes: patternClasses([
            [
              "grid-autofit",
              "As many columns as fit, the items stretched to fill the row.",
            ],
            [
              "grid-autofill",
              "As many columns as fit, with the empty columns kept when there are few items.",
            ],
          ]),
        },
        {
          heading: "Margins, covers and display",
          text: "`margin-trim` and the children of `layout` lose the margin above the first child and below the last. `cover-absolute` fills the positioned box around it. `display-contents` lets its children take its place in the layout.",
          classes: patternClasses([
            [
              "margin-trim",
              "No margin above the first child or below the last.",
            ],
            [
              "layout",
              "Each child loses the margin above its first child and below its last.",
            ],
            ["cover-absolute", "Fills the positioned box around it."],
            [
              "display-contents",
              "Lets its children take its place in the layout.",
            ],
          ]),
        },
        {
          heading: "Images and videos",
          text: "`Img` and `Video` draw these classes. `transparent` drops the gray placeholder behind a picture with see-through parts; `densities` keeps a picture at its own width, never wider than its box.",
          drawnBy: ["Img", "Video"],
          classes: patternClasses([
            ["image", "A picture, on a gray placeholder until it loads."],
            ["video", "A video, on a gray placeholder until it loads."],
            [
              "transparent",
              "With `image` or `video`, no placeholder, and the picture fits inside its box, for one with see-through parts.",
            ],
            [
              "densities",
              "With `image`, keeps a picture at its own width, never wider than its box.",
            ],
          ]),
        },
      ],
    },
    {
      name: "utilities",
      title: "Utilities",
      description:
        "Every single-purpose class of utilities.css, with what it sets.",
      intro:
        "The classes of `utilities.css`. Steps such as `gap-4` or `padding-6` are the spacing tokens; `small`, `medium` and `large` are the section spaces. Use a utility to change one instance of a component. When several utilities have to hold together to create a look, that look is a variant of the component.",
      source: "src/styles/utilities.css",
      groups: utilityPage(read("utilities.css")),
    },
  ];
};

/** The groups of the utilities page: each heading of `utilities.css`, with each class and what it sets. */
const utilityPage = (css: string): Group[] => {
  const comments = classComments(css);
  return utilityGroups(css).map((group) => ({
    heading: group.heading,
    classes: group.classes.map((name) => ({
      name,
      sets: declarations(css, name),
      // The first sentence says what the class does; the rest says why the rule is written as it is.
      description: comments.get(name)?.split(/(?<=\.)\s/)[0],
    })),
  }));
};

/** The classes a page may leave out: the parts of one component's own markup, which no page draws by hand. */
const COMPONENT_PARTS = new Set([
  // The class of every `Icon`, which a field box or a chip styles inside it.
  "icon",
  "data-table-action_busy",
  "heading-anchor_icon",
  // The navigation parts whose root is not a `nav`, named only as where a faded link works.
  "footer_wrap",
  "table-of-contents_wrap",
  "search-dialog_box",
  // The root of every `RichText`, whose written `kbd` keys take the key look.
  "rich-text",
]);

/** Throws for a token or class of a stylesheet that no page lists. */
const checkCoverage = (stylePages: StylePage[]) => {
  const groupsOf = (group: Group): Group[] => [
    group,
    ...(group.groups ?? []).flatMap(groupsOf),
  ];
  const all = stylePages.flatMap((stylePage) =>
    stylePage.groups.flatMap(groupsOf),
  );
  const listed = new Set([
    ...all.flatMap((group) => (group.tokens ?? []).map((token) => token.name)),
    ...all.flatMap((group) => group.themes ?? []),
    ...all.flatMap((group) => (group.classes ?? []).map((entry) => entry.name)),
  ]);
  const base = read("base.css");
  const missing = [
    ...tokenGroups(base)
      .flatMap((group) => group.tokens)
      .filter(
        (token) =>
          !listed.has(token.name) &&
          !(token.bounds && listed.has(token.bounds)),
      )
      .map((token) => token.name),
    ...[...selectorClasses(base)].filter(
      (name) => name.startsWith("theme-") && !listed.has(name),
    ),
    ...[...selectorClasses(read("patterns.css"))].filter(
      (name) => !listed.has(name) && !COMPONENT_PARTS.has(name),
    ),
  ];
  if (missing.length > 0)
    throw new Error(
      `No page of the Styles API Reference lists ${missing.join(", ")}: add it to a group in scripts/style-reference.ts`,
    );
};

const componentsByName = new Map(
  COMPONENTS.map((entry) => [entry.name, entry]),
);

/** Text with each component name in code, such as `TextLink`, linked to its entry in the Components API Reference. */
const linkComponents = (text: string) =>
  text.replace(/(?<!`)`([A-Z][A-Za-z]*)`(?!`)/g, (whole, name: string) => {
    const entry = componentsByName.get(name);
    return entry ? `[${whole}](${componentReferenceHref(entry)})` : whole;
  });

/** Every class of a group, the groups under it too. */
const groupClasses = (group: Group): string[] => [
  ...(group.classes ?? []).map((entry) => entry.name),
  ...(group.groups ?? []).flatMap(groupClasses),
];

/** Whether a component's source names one of `classes` in a string, as its markup or its script sets a class. */
const drawsAny = (name: string, classes: string[]) => {
  const entry = componentsByName.get(name)!;
  const strings =
    readFileSync(
      `src/components/${entry.folder}/${entry.name}.astro`,
      "utf8",
    ).match(/"[^"\n]*"|'[^'\n]*'|`[^`]*`/g) ?? [];
  return classes.some((className) =>
    strings.some((string) =>
      new RegExp(`(?<![\\w-])${className}(?![\\w-])`).test(string),
    ),
  );
};

/**
 * Throws for a `drawnBy` name that the words around it do not name, that is no component, or whose component sets none
 * of the classes it would link to, so a link between the two references never points at the wrong place.
 */
const checkDrawnBy = (
  name: string,
  words: string,
  classes: string[],
  where: string,
) => {
  if (!componentsByName.has(name))
    throw new Error(`${where}: drawnBy names ${name}, which is no component`);
  if (!words.includes(`\`${name}\``))
    throw new Error(`${where}: drawnBy names ${name}, which its text does not`);
  if (!drawsAny(name, classes))
    throw new Error(
      `${where}: drawnBy names ${name}, whose source sets none of ${classes.join(", ")}`,
    );
};

/**
 * For each component, the parts of the Styles API Reference whose classes it draws, in page order: what its entry in
 * the Components API Reference links to, after its guide.
 */
export const styleLinks = (): Map<string, StyleLink[]> => {
  const links = new Map<string, StyleLink[]>();
  const add = (name: string, link: StyleLink) =>
    links.set(name, [...(links.get(name) ?? []), link]);
  for (const stylePage of pages()) {
    const where = `The Styles page ${stylePage.title}`;
    const href = `${BASE}/${stylePage.name}/`;
    for (const name of stylePage.drawnBy ?? []) {
      checkDrawnBy(
        name,
        stylePage.intro,
        stylePage.groups.flatMap(groupClasses),
        where,
      );
      add(name, { text: stylePage.title, href });
    }
    const visit = (group: Group) => {
      for (const name of group.drawnBy ?? []) {
        checkDrawnBy(
          name,
          `${stylePage.intro} ${group.text ?? ""}`,
          groupClasses(group),
          `${where}, group ${group.heading}`,
        );
        add(name, {
          text: group.heading,
          href: `${href}#${anchor(group.heading)}`,
        });
      }
      for (const inner of group.groups ?? []) visit(inner);
    };
    for (const group of stylePage.groups) visit(group);
  }
  return links;
};

/** A table of tokens: a fluid size as its range, with the tokens that bound it named under it. */
const tokenTable = (tokens: Token[], all: Token[]) => {
  const rows = tokens
    .filter((token) => !token.bounds)
    .map((token) => {
      const bounds = all.filter((other) => other.bounds === token.name);
      return [
        code(token.name),
        // A fluid size's range is words, not a value to copy.
        token.fluid ? displayValue(token) : code(token.value),
        [
          bounds.length > 0 &&
            `From ${bounds.map((bound) => code(bound.name)).join(" and ")}, in pixels at 320 and 1440 wide.`,
          token.description && linkComponents(prose(token.description)),
        ]
          .filter(Boolean)
          .join(" "),
      ];
    });
  // A table with no description to give leaves the column out rather than show it empty.
  return rows.some((row) => row[2])
    ? table(["Property", "Value", "Description"], rows)
    : table(
        ["Property", "Value"],
        rows.map((row) => row.slice(0, 2)),
      );
};

const themeTable = (names: string[], base: string) => {
  const values = Object.values(THEME_SELECTORS).map(
    (selector) =>
      new Map(
        themeTokens(base, selector)
          .runs.flat()
          .map(({ name, value }) => [name, value]),
      ),
  );
  return table(
    ["Property", "Light", "Dark", "Brand"],
    names.map((name) => [
      code(name),
      ...values.map((theme) => code(theme.get(name) ?? "")),
    ]),
  );
};

const classTable = (
  classes: { name: string; sets?: string; description?: string }[],
) => {
  const withSets = classes.some((entry) => entry.sets);
  const withDescription = classes.some((entry) => entry.description);
  return table(
    [
      "Class",
      ...(withSets ? ["Sets"] : []),
      ...(withDescription ? ["Description"] : []),
    ],
    classes.map((entry) => [
      code(entry.name),
      ...(withSets ? [entry.sets ? code(entry.sets) : ""] : []),
      ...(withDescription
        ? [linkComponents(prose(entry.description ?? ""))]
        : []),
    ]),
  );
};

const groupBlocks = (
  group: Group,
  level: 2 | 3,
  base: string,
  all: Token[],
): string[] => [
  heading(level, group.heading),
  ...(group.text ? [linkComponents(prose(group.text))] : []),
  ...(group.tokens ? [label("Properties"), tokenTable(group.tokens, all)] : []),
  ...(group.themes
    ? [label("Properties"), themeTable(group.themes, base)]
    : []),
  ...(group.classes ? [label("Classes"), classTable(group.classes)] : []),
  ...(group.groups ?? []).flatMap((inner) => groupBlocks(inner, 3, base, all)),
];

/** The folders of the documentation whose pages explain what a page of this reference lists. */
const GUIDE_FOLDERS = ["foundations", "patterns"];

/** The See also row of a page: its Foundations or Patterns page, which has its name. Throws when it has none. */
const guideLink = (stylePage: StylePage, docs: string) => {
  const folder = GUIDE_FOLDERS.find((candidate) =>
    existsSync(`${docs}/${candidate}/${stylePage.name}.md`),
  );
  if (!folder)
    throw new Error(
      `The Styles page ${stylePage.title} has no guide: add ${GUIDE_FOLDERS.map((candidate) => `${docs}/${candidate}/${stylePage.name}.md`).join(" or ")}`,
    );
  return `${label("See also")} [Guide: ${stylePage.title}](/forma/${folder}/${stylePage.name}/)`;
};

/**
 * The tokens of each section of the Styles API Reference, by the same page names and anchors, which the token previews
 * of the Foundations pages draw (docs/examples/_shared/components/TokenTable.astro, handed them by `examples-build.ts`).
 */
export const tokenPreviews = (): TokenPreviews => {
  const base = read("base.css");
  const shown = (tokens: Token[] = []): PreviewToken[] =>
    tokens
      .filter((token) => !token.bounds)
      .map((token) => ({
        name: token.name,
        value: displayValue(token),
        ...(token.description ? { description: token.description } : {}),
      }));
  const sections: Record<string, TokenSection> = {};
  for (const stylePage of pages())
    for (const group of stylePage.groups) {
      // A group of classes has no token to draw.
      if (!group.tokens?.length && !group.groups?.length) continue;
      const themes = group.groups?.filter((entry) => entry.themes);
      const styles = group.groups?.filter((entry) => entry.className);
      sections[`${stylePage.name}#${anchor(group.heading)}`] = {
        tokens: shown(group.tokens),
        ...(themes?.length
          ? {
              themes: themes.map((entry) => ({
                heading: entry.heading,
                names: entry.themes!,
              })),
            }
          : {}),
        ...(styles?.length
          ? {
              styles: styles.map((entry) => ({
                heading: entry.heading,
                className: entry.className!,
                tokens: shown(entry.tokens),
              })),
            }
          : {}),
      };
    }
  const theme = (label: string, selector: RegExp) => ({
    label,
    className: `theme-${label.toLowerCase()}`,
    values: Object.fromEntries(
      themeTokens(base, selector)
        .runs.flat()
        .map(({ name, value }) => [name, value]),
    ),
  });
  return {
    sections,
    themes: [
      theme("Light", THEME_SELECTORS.light),
      theme("Dark", THEME_SELECTORS.dark),
      theme("Brand", THEME_SELECTORS.brand),
    ],
  };
};

/**
 * The pages of the Styles API Reference: the overview, then one page per Foundations and Patterns page. `docs` is the
 * documentation folder, where a page finds its guide to link.
 */
export const stylePages = (docs: string): ReferencePage[] => {
  const stylePages = pages();
  checkCoverage(stylePages);
  const base = read("base.css");
  const all = tokenGroups(base).flatMap((group) => group.tokens);

  const overview: ReferencePage = {
    path: "styles/overview.md",
    markdown: page(
      frontMatter({
        title: "Overview",
        description:
          "The reference of Forma's styles: every custom property and class of its stylesheets.",
        order: 1,
      }),
      [
        "Tangerina Forma's styles are plain CSS: custom properties, which the documentation calls tokens, and classes. These pages list every token with its value and every class with what it is for, grouped as the Foundations and Patterns pages group them. They are generated from the stylesheets, so they always match them.",
        heading(2, "Pages"),
        stylePages
          .map(
            (stylePage) =>
              `- [${stylePage.title}](${BASE}/${stylePage.name}/): ${prose(stylePage.description)}`,
          )
          .join("\n"),
        heading(2, "Conventions"),
        [
          `- **Imports.** A site imports one stylesheet, once, in its layout: ${code('import "@tangerina-io/forma/styles/global.css";')}. It loads \`base.css\`, \`patterns.css\` and \`utilities.css\` in the layers \`base\`, \`patterns\`, \`components\` and \`utilities\`, lowest priority first, so a utility always wins over a component's own style.`,
          "- **Tokens.** Use a token with `var()`, such as `var(--space-4)`. A component names a role, such as `--background-2`, never a swatch, so it works in every theme.",
          "- **Fluid sizes.** A fluid size grows with the window. Its value is written as its range in pixels: the first number at 320 pixels wide, the second from 1440. Its `-min` and `-max` tokens hold the two numbers.",
          "- **Entries.** A **Properties** table lists tokens and a **Classes** table lists classes.",
          "- **Classes.** A pattern class is drawn by the components and may be put on plain HTML that no component fits. A utility class changes one thing on one element.",
        ].join("\n"),
      ],
    ),
  };

  return [
    overview,
    ...stylePages.map((stylePage, index): ReferencePage => ({
      path: `styles/${stylePage.name}.md`,
      markdown: page(
        frontMatter({
          title: stylePage.title,
          description: stylePage.description,
          order: index + 2,
          source: stylePage.source,
        }),
        [
          linkComponents(prose(stylePage.intro)),
          guideLink(stylePage, docs),
          ...stylePage.groups.flatMap((group) =>
            groupBlocks(group, 2, base, all),
          ),
        ],
      ),
    })),
  ];
};
