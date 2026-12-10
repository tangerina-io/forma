/*
 * The Components API Reference: a page per folder of `src/components`, with an entry per component that gives its
 * import, its properties, the attributes it passes on, its slots and its file. Everything comes from the components'
 * own source through `props.ts`, and the leads from `catalog.ts`, so the pages never drift from the components.
 */
import { existsSync, readdirSync } from "node:fs";
import {
  CATEGORIES,
  COMPONENTS,
  componentAnchor,
  componentSlug,
  type ComponentEntry,
} from "./catalog.ts";
import {
  code,
  frontMatter,
  heading,
  kindLine,
  label,
  list,
  page,
  prose,
  type ReferencePage,
} from "./markdown.ts";
import { componentDoc, type PropDoc } from "./props.ts";
import { styleLinks, type StyleLink } from "./style-reference.ts";

/** The package's name, which every import starts with. */
const PACKAGE = "@tangerina-io/forma";

/** Where the reference's pages are served on the Help site. */
const BASE = "/forma/api-references/components";

/** A union of literals as "`A` or `B`", as the other API references write a choice; any other type as one piece of code. */
const typeText = (type: string) =>
  /[({]/.test(type) ? code(type) : list(type.split(" | ").map(code));

/** The default as the other API references write it, at the end of the entry: "Default `x`." Nothing when it has none. */
const defaultText = (prop: PropDoc) => {
  if (prop.required) return undefined;
  if (prop.defaultFrom) {
    const names = list(prop.defaultFrom.props.map(code), "and");
    return prop.defaultFrom.same
      ? `Default: the value of ${names}.`
      : `Default: worked out from ${names}.`;
  }
  return prop.defaultValue ? `Default ${code(prop.defaultValue)}.` : undefined;
};

/** What a property's doc comment leaves to its type: the variants that take it and the numbers it allows. */
const notes = (prop: PropDoc) => {
  const lines: string[] = [];
  if (prop.only) {
    const { prop: other, values, except } = prop.only;
    lines.push(
      values.length === 0
        ? `Only with ${code(other)}.`
        : `${except ? "Not with" : "Only with"} ${code(other)} ${list(values.map(code))}.`,
    );
  }
  const range = [
    prop.min !== undefined && `at least ${code(prop.min)}`,
    prop.max !== undefined && `at most ${code(prop.max)}`,
  ].filter((part): part is string => typeof part === "string");
  if (range.length > 0 || prop.integer)
    lines.push(
      `${prop.integer ? "A whole number" : "A number"}${range.length > 0 ? `, ${range.join(" and ")}` : ""}.`,
    );
  return lines;
};

/** The properties as the other API references write fields: "- `name` (`type`): what it does. Default `x`." */
const propertiesList = (props: PropDoc[]) =>
  props
    .map((prop) => {
      const text = [
        prop.description && prose(prop.description),
        ...notes(prop),
        defaultText(prop),
      ]
        .filter(Boolean)
        .join(" ");
      return `- ${code(prop.name)} (${typeText(prop.type)})${text ? `: ${text}` : ""}`;
    })
    .join("\n");

/** The import and the `Props` type, the component's signature: a `?` marks a property it can do without. */
const signature = (name: string, path: string, props: PropDoc[]) =>
  [
    "```ts",
    `import ${name} from "${PACKAGE}/components/${path}.astro";`,
    ...(props.length > 0
      ? [
          "",
          "interface Props {",
          ...props.map(
            (prop) =>
              `  ${prop.name}${prop.required ? "" : "?"}: ${prop.type};`,
          ),
          "}",
        ]
      : []),
    "```",
  ].join("\n");

/**
 * The See also row: the component's guide page, when the documentation has one (`docs/components/<folder>/<slug>.md`),
 * then each part of the Styles API Reference whose classes it draws, as the Deformable API references link a guide and
 * then an item's twins.
 */
const seeAlso = (entry: ComponentEntry, docs: string, styles: StyleLink[]) => {
  const slug = componentSlug(entry.name);
  const links = [
    ...(existsSync(`${docs}/components/${entry.folder}/${slug}.md`)
      ? [`[Guide: ${entry.name}](/forma/components/${entry.folder}/${slug}/)`]
      : []),
    ...styles.map((style) => `[Styles: ${style.text}](${style.href})`),
  ];
  return links.length > 0
    ? `${label("See also")} ${links.join(" · ")}`
    : undefined;
};

const entry = (
  component: ComponentEntry,
  docs: string,
  styles: Map<string, StyleLink[]>,
) => {
  const path = `${component.folder}/${component.name}`;
  const doc = componentDoc(path);
  const elements = list(doc.attributes.map((element) => code(`<${element}>`)));
  const slots = list(
    doc.slots.map((slot) =>
      slot === "default" ? "the default slot" : `the ${code(slot)} slot`,
    ),
    "and",
  );
  return [
    heading(2, component.name, componentAnchor(component.name)),
    kindLine("Component", `src/components/${path}.astro`),
    signature(component.name, path, doc.props),
    prose(component.lead),
    label("Properties"),
    doc.props.length > 0
      ? propertiesList(doc.props)
      : "It takes no properties.",
    ...(doc.attributes.length > 0
      ? [
          label("Attributes"),
          `Any other attribute of ${elements} passes on to the element the component draws, and ${code("class")} takes utility classes.`,
        ]
      : []),
    ...(doc.slots.length > 0 ? [label("Slots"), `It takes ${slots}.`] : []),
    seeAlso(component, docs, styles.get(component.name) ?? []),
  ]
    .filter((block): block is string => Boolean(block))
    .join("\n\n");
};

/** Throws for a component file the catalog lacks, so a new component never misses its entry. */
const checkCatalog = () => {
  const root = "src/components";
  const files = readdirSync(root).flatMap((folder) =>
    readdirSync(`${root}/${folder}`)
      .filter((file) => file.endsWith(".astro"))
      .map((file) => `${folder}/${file.replace(/\.astro$/, "")}`),
  );
  const listed = new Set(
    COMPONENTS.map((entry) => `${entry.folder}/${entry.name}`),
  );
  const missing = files.filter((file) => !listed.has(file));
  if (missing.length > 0)
    throw new Error(
      `scripts/catalog.ts has no entry for ${missing.map((file) => `src/components/${file}.astro`).join(", ")}`,
    );
};

/**
 * The pages of the Components API Reference: the overview, then one page per folder in the catalog's order. `docs` is
 * the documentation folder, where an entry finds its component's guide page to link.
 */
export const componentPages = (docs: string): ReferencePage[] => {
  checkCatalog();
  const styles = styleLinks();
  const overview: ReferencePage = {
    path: "components/overview.md",
    markdown: page(
      frontMatter({
        title: "Overview",
        description:
          "The reference of Forma's components: what each one takes, folder by folder.",
        order: 1,
      }),
      [
        "Tangerina Forma's components are Astro components, one file each under `src/components/<folder>/`. These pages list every component with its import, its properties, the attributes it passes on and its slots. They are generated from the components' own source, so they always match it.",
        "For examples and guidelines, start with [Get started](/forma/get-started/).",
        heading(2, "Pages"),
        CATEGORIES.map(
          (category) =>
            `- [${category.label}](${BASE}/${category.folder}/): ${prose(category.text)}`,
        ).join("\n"),
        heading(2, "Conventions"),
        [
          `- **Imports.** Import a component by its path under \`src/\`, without the \`src/\`, such as ${code(`import Button from "${PACKAGE}/components/interactive/Button.astro";`)}. The kind line under each heading gives the component's file.`,
          "- **Properties.** The block under the kind line gives the import and the `Props` type, where a `?` marks a property the component can do without. The list under it gives each property's type and what it does, and ends with its default when it has one. A property that only some variants take says which.",
          "- **Rendering.** A component with a `render` property draws nothing when it is `false`, so a page can leave a part out without a condition around it.",
          "- **Attributes.** A component that passes on other attributes names the elements that take them. `class` takes utility classes, listed in the [Styles API Reference](/forma/api-references/styles/utilities/).",
          "- **Slots.** A component's slots are listed by name. The default slot is the content between its tags.",
        ].join("\n"),
      ],
    ),
  };

  const folders = CATEGORIES.map((category, index): ReferencePage => {
    const components = COMPONENTS.filter(
      (component) => component.folder === category.folder,
    );
    return {
      path: `components/${category.folder}.md`,
      markdown: page(
        frontMatter({
          title: category.label,
          description: category.text,
          order: index + 2,
          source: `src/components/${category.folder}`,
        }),
        [
          // The description above already gives the folder's lead, so the page opens with what an entry holds.
          "Each entry gives the component's import, its properties, the attributes it passes on and its slots.",
          ...components.map((component) => entry(component, docs, styles)),
        ],
      ),
    };
  });

  return [overview, ...folders];
};
