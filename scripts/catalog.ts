/*
 * The package's components by folder, each with the sentence that leads its entry in the Components API Reference.
 * The same sentence is the description of the component's page, `docs/components/<folder>/<slug>.md`.
 */

/** A folder of `src/components`. */
export interface Category {
  /** The folder's name, as in the import path. */
  folder: string;
  /** The folder's name, the title of its page of the Components API Reference. */
  label: string;
  /** What the folder's components are for, the description of that page. */
  text: string;
}

/** A component of the package. */
export interface ComponentEntry {
  /** The folder it lives in. */
  folder: string;
  /** Its file name without `.astro`, such as `Button`. */
  name: string;
  /** One sentence on what it is, the description of its page and the lead of its API Reference entry. */
  lead: string;
}

export const CATEGORIES: Category[] = [
  {
    folder: "content",
    label: "Content",
    text: "Blocks that carry a page's words: notices, lists, trails and calls to action.",
  },
  {
    folder: "form",
    label: "Form",
    text: "Fields and the form that sends them, with their labels, hints and limits.",
  },
  {
    folder: "global",
    label: "Global",
    text: "The parts every page shares: the bar, the footer, the sidebar and the tooltip.",
  },
  {
    folder: "interactive",
    label: "Interactive",
    text: "Controls that respond to a press: buttons, menus, tabs, dialogs and pagers.",
  },
  {
    folder: "item",
    label: "Item",
    text: "One item of a set, such as a card or a price plan.",
  },
  {
    folder: "media",
    label: "Media",
    text: "Icons, pictures, videos, avatars and the spinner.",
  },
  {
    folder: "section",
    label: "Section",
    text: "Sections of a page whose styles or scripts act on the section itself.",
  },
  {
    folder: "typography",
    label: "Typography",
    text: "Headings, paragraphs, links, long text, code and keys.",
  },
  {
    folder: "utility",
    label: "Utility",
    text: "Parts with little or nothing to see, such as the page head and dates.",
  },
  {
    folder: "wrapper",
    label: "Wrapper",
    text: "Layout: sections, grids, columns and the rows that hold buttons.",
  },
];

export const COMPONENTS: ComponentEntry[] = [
  {
    folder: "content",
    name: "Breadcrumbs",
    lead: "The trail of pages above the one shown, each a link back up.",
  },
  {
    folder: "content",
    name: "CallToAction",
    lead: "A band that closes a page with a title, a line of text and its buttons.",
  },
  {
    folder: "content",
    name: "DetailList",
    lead: "A list of terms and their values, such as an invoice's details.",
  },
  {
    folder: "content",
    name: "DetailListItem",
    lead: "One term and its value in a DetailList.",
  },
  {
    folder: "content",
    name: "EmptyState",
    lead: "The message a list or a page shows when it holds nothing yet, with what to do next.",
  },
  {
    folder: "content",
    name: "FileList",
    lead: "A list of files, each a row with its icon, name and size.",
  },
  {
    folder: "content",
    name: "MessageThread",
    lead: "A conversation, as signed cards or as chat bubbles.",
  },
  {
    folder: "content",
    name: "NoScriptNotice",
    lead: "The notice a page shows when JavaScript is off.",
  },
  {
    folder: "content",
    name: "Notice",
    lead: "A banner that tells the reader of a state, news, a risk or a failure.",
  },
  {
    folder: "content",
    name: "PageHeader",
    lead: "A page's title and the sentence under it, at the top of the page.",
  },
  {
    folder: "content",
    name: "PageSequence",
    lead: "Links to the page before and the page after, at the end of a guide.",
  },
  {
    folder: "content",
    name: "ResultList",
    lead: "The results of a search, as a page's list or in a search box.",
  },
  {
    folder: "content",
    name: "SectionHeader",
    lead: "A section's title and the faded text under it, at the top of the section.",
  },
  {
    folder: "content",
    name: "StepsTimeline",
    lead: "A few steps in order, each an icon, a title and a line of text.",
  },
  {
    folder: "content",
    name: "TableOfContents",
    lead: "The page's headings as links, beside the article or folded at its top.",
  },
  {
    folder: "form",
    name: "ChatComposer",
    lead: "The box a message is written in, with its attachments and Send button.",
  },
  {
    folder: "form",
    name: "Choice",
    lead: "A checkbox, a radio button or a switch, with its label.",
  },
  {
    folder: "form",
    name: "Fieldset",
    lead: "A group of fields under one legend.",
  },
  {
    folder: "form",
    name: "FileField",
    lead: "A field that takes files, by picking, dropping or pasting them.",
  },
  {
    folder: "form",
    name: "Form",
    lead: "A form that checks its fields, sends them and shows how it went.",
  },
  {
    folder: "form",
    name: "HiddenForm",
    lead: "A form with no fields of its own, posted by a button elsewhere on the page.",
  },
  {
    folder: "form",
    name: "Input",
    lead: "A one-line field set up for its kind of value, such as text, email, password or search.",
  },
  {
    folder: "form",
    name: "InputList",
    lead: "A list of one-line fields that grows and shrinks with Add and Delete.",
  },
  {
    folder: "form",
    name: "PictureField",
    lead: "A field that picks, crops and sends an account's picture.",
  },
  {
    folder: "form",
    name: "Range",
    lead: "A slider that picks a number between two bounds.",
  },
  {
    folder: "form",
    name: "Select",
    lead: "A field that picks one value from a list.",
  },
  {
    folder: "form",
    name: "Textarea",
    lead: "A field of several lines that grows with its text.",
  },
  {
    folder: "global",
    name: "Footer",
    lead: "The page's footer: the logo, link columns, the theme switch and the legal row.",
  },
  {
    folder: "global",
    name: "Logo",
    lead: "The Tangerina mark and name, alone or as the link home.",
  },
  {
    folder: "global",
    name: "Nav",
    lead: "The bar at the top of every page, with its menu on a phone.",
  },
  { folder: "global", name: "NavLink", lead: "One link of the bar's menu." },
  {
    folder: "global",
    name: "SidebarNav",
    lead: "The sidebar of a set of pages, in folders, and its bar on a phone.",
  },
  {
    folder: "global",
    name: "SkipLink",
    lead: "The first link of a page, which skips the bar for keyboard readers.",
  },
  {
    folder: "global",
    name: "ThemeSelect",
    lead: "The switch between the system, light and dark themes.",
  },
  {
    folder: "global",
    name: "Tooltip",
    lead: "The one tooltip of a page, shown for elements that ask for it by attribute.",
  },
  {
    folder: "global",
    name: "UserMenu",
    lead: "The signed-in account's menu: its picture, name, links and Sign out.",
  },
  {
    folder: "interactive",
    name: "Accordion",
    lead: "A set of items that open and close, one or several at a time.",
  },
  {
    folder: "interactive",
    name: "AccordionItem",
    lead: "One item of an Accordion: a heading that opens its content.",
  },
  {
    folder: "interactive",
    name: "Button",
    lead: "A button, or a link drawn as one, with words or a mark such as play, close or an arrow.",
  },
  {
    folder: "interactive",
    name: "Dropdown",
    lead: "A button that opens a menu or a panel under it.",
  },
  {
    folder: "interactive",
    name: "Marquee",
    lead: "A row of items that scrolls on its own, without end.",
  },
  {
    folder: "interactive",
    name: "Modal",
    lead: "A dialog over the page, which keeps the reader until it closes.",
  },
  {
    folder: "interactive",
    name: "Pager",
    lead: "The buttons that step through the pages of a list, and its range.",
  },
  {
    folder: "interactive",
    name: "SearchDialog",
    lead: "A search field that opens in a box over the page, with its results.",
  },
  {
    folder: "interactive",
    name: "SearchPager",
    lead: "A search field over a list, which filters and pages it.",
  },
  {
    folder: "interactive",
    name: "Slider",
    lead: "A row of slides that scrolls sideways, with its arrows.",
  },
  {
    folder: "interactive",
    name: "SplitButton",
    lead: "A button with a second one beside it that opens more choices.",
  },
  {
    folder: "interactive",
    name: "SuggestionCards",
    lead: "A few cards of words to pick from, such as questions to ask.",
  },
  { folder: "interactive", name: "TabLink", lead: "One tab of a Tabs set." },
  {
    folder: "interactive",
    name: "Tabs",
    lead: "Panels behind a row of tabs, shown one at a time.",
  },
  {
    folder: "item",
    name: "Card",
    lead: "A box for one item of a set, with its icon or picture, title, text and button.",
  },
  {
    folder: "item",
    name: "PricingPlan",
    lead: "One plan of a price table: its price, what it includes and its button.",
  },
  {
    folder: "media",
    name: "Avatar",
    lead: "An account's picture, or its initials when it has none.",
  },
  {
    folder: "media",
    name: "Icon",
    lead: "An SVG icon at one of the set sizes, in the color of the text.",
  },
  {
    folder: "media",
    name: "Img",
    lead: "A picture, sized and compressed for the screens it shows on.",
  },
  {
    folder: "media",
    name: "Overlay",
    lead: "A tint over a picture or a video, so the text on it reads.",
  },
  {
    folder: "media",
    name: "ShowcaseVideo",
    lead: "A video that plays in its frame, with a title and text over it.",
  },
  {
    folder: "media",
    name: "Spinner",
    lead: "A turning mark that shows something is loading.",
  },
  {
    folder: "media",
    name: "Video",
    lead: "A video in a frame, playing on its own or with controls.",
  },
  {
    folder: "section",
    name: "AuthSplit",
    lead: "The sign-in page's layout: the form beside a picture.",
  },
  {
    folder: "section",
    name: "HeroScroll",
    lead: "A first section over a video that plays as the page scrolls.",
  },
  {
    folder: "typography",
    name: "Code",
    lead: "Code in a line of text, or a block with a Copy button and, when given, a header naming its language.",
  },
  {
    folder: "typography",
    name: "Eyebrow",
    lead: "The short line over a heading that says where it sits.",
  },
  {
    folder: "typography",
    name: "Heading",
    lead: "A heading at any level, in any of the type styles, with its link.",
  },
  {
    folder: "typography",
    name: "Key",
    lead: "A key to press, or a combination with a box for each key.",
  },
  {
    folder: "typography",
    name: "Paragraph",
    lead: "A paragraph in one of the type styles.",
  },
  {
    folder: "typography",
    name: "RichText",
    lead: "Written HTML, such as a guide or legal terms, in the page's styles.",
  },
  {
    folder: "typography",
    name: "TextLink",
    lead: "An underlined link, in a sentence or on its own.",
  },
  {
    folder: "utility",
    name: "BaseHead",
    lead: "The tags of a page's head: title, description, social cards, font, theme and layers.",
  },
  {
    folder: "utility",
    name: "DropOnceParameter",
    lead: "A script that takes a one-time parameter off the address once its news has shown.",
  },
  {
    folder: "utility",
    name: "ExamplePage",
    lead: "The page around an example that a documentation page shows in a frame.",
  },
  {
    folder: "utility",
    name: "FormattedDate",
    lead: "A date written for the reader, in a `time` element.",
  },
  {
    folder: "utility",
    name: "LayerOrder",
    lead: "The order of the cascade layers, set before any style loads.",
  },
  {
    folder: "utility",
    name: "ThemeRestore",
    lead: "A script that puts the reader's theme back before the page draws.",
  },
  {
    folder: "wrapper",
    name: "ButtonWrapper",
    lead: "A row of buttons that wraps on narrow screens.",
  },
  {
    folder: "wrapper",
    name: "ContentWrapper",
    lead: "A block of content laid out and aligned in one column or two.",
  },
  {
    folder: "wrapper",
    name: "Grid",
    lead: "A grid of a set number of columns per screen width, or as many as fit.",
  },
  {
    folder: "wrapper",
    name: "Section",
    lead: "A band of the page with its theme, its room above and below and its width.",
  },
  {
    folder: "wrapper",
    name: "SidebarLayout",
    lead: "A page with a sidebar, an article and a column beside it, such as a guide.",
  },
];

/** A component's name in an address: `TableOfContents` is `table-of-contents`. */
export const componentSlug = (name: string) =>
  name.replace(/(?<=[a-z0-9])(?=[A-Z])/g, "-").toLowerCase();

/** A component's entry id in the Components API Reference: its name in lower case, such as `button` for `Button`. */
export const componentAnchor = (name: string) => name.toLowerCase();

/** The address of a component's entry in the Components API Reference, which the Styles API Reference links to. */
export const componentReferenceHref = (entry: ComponentEntry) =>
  `/forma/api-references/components/${entry.folder}/#${componentAnchor(entry.name)}`;
