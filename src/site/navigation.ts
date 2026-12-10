/*
 * The site's pages in reading order, and the sidebar drawn from them. A component's page joins its folder by being
 * there: a file at `src/pages/components/<folder>/<slug>.astro` for a component of the catalog. A page of the Styles
 * folders joins by its entry here, and its lead puts it on the folder's overview too.
 */
import type { ComponentProps } from "astro/types";
import type SidebarNav from "../components/global/SidebarNav.astro";
import {
  CATEGORIES,
  COMPONENTS,
  componentHref,
  type ComponentEntry,
} from "./catalog.ts";

/** A page of the site. */
export interface SitePage {
  /** The page's title, in the pager and its h1, and in the sidebar unless `label` is set. */
  title: string;
  /** Words in the sidebar and the trail when they differ from the title, as a folder's `Overview` does. */
  label?: string;
  /** The sentence under its title, and its card's text on its folder's overview. */
  lead?: string;
  /** The page's address. */
  href: string;
  /** The sidebar group it sits under, such as `Styles`. */
  group?: string;
  /** The folder of that group it sits in, such as `Content`. */
  folder?: string;
}

/** The pages under each group of the sidebar, folder by folder. */
interface Group {
  /** Words over the group. */
  label: string;
  /** Its folders in order, each with its pages. */
  folders: { label: string; pages: SitePage[] }[];
}

/** The repository's page on GitHub. */
export const REPOSITORY_URL = "https://github.com/tangerina-io/design";

/** A file of the repository on GitHub, by its path from the repository's root. */
export const sourceUrl = (path: string) =>
  `${REPOSITORY_URL}/blob/main/${path}`;

const pageFiles = Object.keys(
  import.meta.glob("../pages/components/*/*.astro"),
);

/** Whether the component has a page yet. */
export const hasPage = (entry: ComponentEntry) =>
  pageFiles.includes(`../pages${componentHref(entry)}.astro`);

const FIRST: SitePage[] = [
  { title: "Overview", href: "/" },
  { title: "Get started", href: "/get-started" },
];

const STYLES: Group = {
  label: "Styles",
  folders: [
    {
      label: "Foundations",
      pages: [
        {
          title: "Foundations",
          label: "Overview",
          href: "/foundations",
          lead: "The tokens every style is built on, from color and type to spacing, corners and motion, with the icons and a list of all components.",
        },
        {
          title: "Color",
          href: "/foundations/color",
          lead: "The swatches the palette is drawn from, and the colors each theme gives them: light, dark and brand.",
        },
        {
          title: "Typography",
          href: "/foundations/typography",
          lead: "One family, Inter, set in a fluid scale: every size grows with the window between 320 and 1440 pixels wide.",
        },
        {
          title: "Spacing",
          href: "/foundations/spacing",
          lead: "The steps of room between and inside elements, the room around sections, the page's margins and widths, and the sizes of controls.",
        },
        {
          title: "Radius",
          href: "/foundations/radius",
          lead: "The corners of every box, from a highlight in a line of text to a round button, and the widths of borders and focus rings.",
        },
        {
          title: "Motion and elevation",
          href: "/foundations/motion-and-elevation",
          lead: "How fast things change under the pointer or open, the one shadow of a floating panel, and how a control that does nothing now fades.",
        },
        {
          title: "Icons",
          href: "/icons",
          lead: "Every UI icon, the Tangerina and Deformable brand marks and the logos the sites link to, each an SVG on a 24 by 24 frame.",
        },
        {
          title: "Components",
          href: "/components",
          lead: "Every component of the package, by folder. A component's page has its examples, with their source, and its properties.",
        },
      ],
    },
    {
      label: "Patterns",
      pages: [
        {
          title: "Patterns",
          label: "Overview",
          href: "/patterns",
          lead: "The classes several components share, from a field's box to a table's rows, and the single-purpose utilities.",
        },
        {
          title: "Fields",
          href: "/patterns/fields",
          lead: "The classes of a form field, a highlighted field and the chips a reader puts in.",
        },
        {
          title: "Menus",
          href: "/patterns/menus",
          lead: "The rows of a menu, each with a mark, a title and a line of text, and the panel a script opens.",
        },
        {
          title: "Surfaces",
          href: "/patterns/surfaces",
          lead: "The look of a card on a plain box: filled, brand and outlined.",
        },
        {
          title: "Tables",
          href: "/patterns/tables",
          lead: "A frame for wide tables, and rows of data that fold into lines when there is little room.",
        },
        {
          title: "Text",
          href: "/patterns/text",
          lead: "A heading's accent, text cut off at one line or a few, and a price on one baseline.",
        },
        {
          title: "Layout",
          href: "/patterns/layout",
          lead: "The flex and grid classes for plain HTML in a custom component, and a few helpers for margins, covers and display.",
        },
        {
          title: "Utilities",
          href: "/patterns/utilities",
          lead: "Single-purpose classes for spacing, alignment, size, type and display.",
        },
      ],
    },
  ],
};

const componentGroup = (): Group => ({
  label: "Components",
  folders: CATEGORIES.map((category) => ({
    label: category.label,
    pages: COMPONENTS.filter(
      (entry) => entry.folder === category.folder && hasPage(entry),
    ).map((entry) => ({ title: entry.name, href: componentHref(entry) })),
  })).filter((folder) => folder.pages.length > 0),
});

const LAST: SitePage[] = [{ title: "License", href: "/license" }];

/** Pages outside the sidebar, the reading order and the sitemap. */
const UNLISTED: SitePage[] = [{ title: "Page not found", href: "/404" }];

const groups = () => [STYLES, componentGroup()];

/** Every page of the site in reading order: the sidebar's, top to bottom. */
export const sitePages = (): SitePage[] => [
  ...FIRST,
  ...groups().flatMap((group) =>
    group.folders.flatMap((folder) =>
      folder.pages.map((page) => ({
        ...page,
        group: group.label,
        folder: folder.label,
      })),
    ),
  ),
  ...LAST,
];

/** A page's address as the sidebar writes it, whatever form the build gives it. */
export const normalizePath = (path: string) =>
  path
    .replace(/\.html$/, "")
    .replace(/\/index$/, "")
    .replace(/(.)\/+$/, "$1") || "/";

/** The page at `path`, and the pages before and after it in reading order. */
export const pageAt = (path: string) => {
  const unlisted = UNLISTED.find((page) => page.href === normalizePath(path));
  if (unlisted) return { page: unlisted, previous: undefined, next: undefined };
  const pages = sitePages();
  const index = pages.findIndex((page) => page.href === normalizePath(path));
  if (index < 0) throw new Error(`The site's pages have no ${path}`);
  return {
    page: pages[index]!,
    previous: pages[index - 1],
    next: pages[index + 1],
  };
};

/** The pages of the folder whose overview is at `href`, after the overview itself. */
export const folderPages = (href: string) => {
  const pages = sitePages();
  const overview = pages.find((page) => page.href === href);
  if (!overview?.folder) throw new Error(`The site's folders have no ${href}`);
  return pages.filter(
    (page) =>
      page !== overview &&
      page.group === overview.group &&
      page.folder === overview.folder,
  );
};

/** The sidebar's items. */
export const sidebarItems = (): ComponentProps<typeof SidebarNav>["items"] => [
  ...FIRST.map((page) => ({ kind: "link" as const, ...pageLink(page) })),
  ...groups().map((group) => ({
    kind: "group" as const,
    label: group.label,
    sections: group.folders.map((folder) => ({
      label: folder.label,
      links: folder.pages.map(pageLink),
    })),
  })),
  ...LAST.map((page) => ({ kind: "link" as const, ...pageLink(page) })),
];

const pageLink = (page: SitePage) => ({
  label: page.label ?? page.title,
  href: page.href,
});
