/*
 * The Markdown pieces the API reference pages are written with, in the layout of the Help site's other API references:
 * front matter, entry headings with their own ids, kind lines, bold labels, lists and tables.
 */

/** One page of an API reference: its path under `docs/api-references/` and its Markdown. */
export interface ReferencePage {
  /** The page's path under `docs/api-references/`, such as `components/interactive.md`. */
  path: string;
  /** The page's Markdown, front matter first. */
  markdown: string;
}

/** The front matter the Help site reads: title, description, order, and the file the page documents when there is one. */
export const frontMatter = (fields: {
  title: string;
  description: string;
  order: number;
  source?: string;
}) =>
  [
    "---",
    `title: ${JSON.stringify(fields.title)}`,
    `description: ${JSON.stringify(fields.description)}`,
    `order: ${fields.order}`,
    ...(fields.source ? [`source: ${JSON.stringify(fields.source)}`] : []),
    "---",
  ].join("\n");

/** An id for a heading's words: lower case, with every run of other characters a dash. */
export const anchor = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** A heading with its own id, which the Help site gives the heading in place of one made from its words. */
export const heading = (level: 2 | 3, text: string, id = anchor(text)) =>
  `${"#".repeat(level)} ${text} {#${id}}`;

/** Text as inline code, with a fence long enough for the backticks inside it. */
export const code = (text: string) => {
  const longest = Math.max(
    0,
    ...[...text.matchAll(/`+/g)].map((match) => match[0].length),
  );
  const fence = "`".repeat(longest + 1);
  const pad = text.startsWith("`") || text.endsWith("`") ? " " : "";
  return `${fence}${pad}${text}${pad}${fence}`;
};

/** Items joined as words: `a`, `a or b`, `a, b or c`. */
export const list = (items: string[], last = "or") =>
  items.length < 2
    ? (items[0] ?? "")
    : `${items.slice(0, -1).join(", ")} ${last} ${items.at(-1)}`;

/**
 * Words from a doc comment or a stylesheet comment, safe in Markdown: a `<` outside code would open an HTML tag, and
 * the Help site would drop what follows it.
 */
export const prose = (text: string) =>
  text
    .split(/(`[^`]*`)/)
    .map((part, index) => (index % 2 === 1 ? part : part.replace(/</g, "&lt;")))
    .join("");

/** A table's cell: one line, with every `|` escaped, inside code too, so it never ends the cell. */
const cell = (text: string) =>
  text.replace(/\s*\n\s*/g, " ").replace(/\|/g, "\\|") || " ";

/** A table, with its header row. */
export const table = (header: string[], rows: string[][]) =>
  [
    `| ${header.map(cell).join(" | ")} |`,
    `| ${header.map(() => "---").join(" | ")} |`,
    ...rows.map((row) => `| ${row.map(cell).join(" | ")} |`),
  ].join("\n");

/** A bold label over the block after it, which the Help site sets apart in a reference, such as **Properties**. */
export const label = (text: string) => `**${text}**`;

/** The line under an entry's heading that gives its kind and its path, such as **Component** · `src/...`. */
export const kindLine = (kind: string, path: string) =>
  `**${kind}** · ${code(path)}`;

/** A page from its front matter and blocks, a blank line between blocks and one line break at the end. */
export const page = (head: string, blocks: (string | false | undefined)[]) =>
  `${[head, ...blocks.filter((block): block is string => Boolean(block))].join("\n\n")}\n`;
