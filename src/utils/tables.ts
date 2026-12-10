/** A code name with a break point after each `_`, before each `::` and between camelCase words. */
const breakCodeName = (text: string) =>
  text
    .replace(/_/g, "_<wbr>")
    .replace(/(?<!:)::/g, "<wbr>::")
    .replace(/(?<=[a-z])(?=[A-Z])/g, "<wbr>");

const stripTags = (html: string) => html.replace(/<[^>]+>/g, "").trim();

/**
 * Frames each table of rendered HTML, such as Markdown's, for `RichText`: in the table frame, which scrolls sideways on
 * its own and takes focus so a keyboard can scroll it, each cell labelled by its column's heading in `data-label`, and
 * each code name in it with its break points. With `stack`, a narrow screen shows each row as a block of labelled
 * lines instead of scrolling. Only the tags a renderer writes are matched, so the HTML must hold no raw HTML of its own.
 */
export function frameTables(
  html: string,
  options: { stack?: boolean; label?: string } = {},
): string {
  const { stack = true, label = "Table" } = options;
  return html.replace(/<table>[\s\S]*?<\/table>/g, (table) => {
    const labels = [...table.matchAll(/<th\b[^>]*>([\s\S]*?)<\/th>/g)].map(
      ([, inner]) => stripTags(inner).replace(/"/g, "&quot;"),
    );
    const labelled = table
      .replace(/<tr>([\s\S]*?)<\/tr>/g, (_, cells: string) => {
        let column = 0;
        return `<tr>${cells.replace(
          /<td\b([^>]*)>/g,
          (_, attributes: string) =>
            `<td${attributes} data-label="${labels[column++] ?? ""}">`,
        )}</tr>`;
      })
      .replace(
        /<code>([^<]*)<\/code>/g,
        (_, text: string) => `<code>${breakCodeName(text)}</code>`,
      );
    const classes = stack
      ? "table-frame rich-text_table stack"
      : "table-frame rich-text_table";
    return `<div class="${classes}" role="region" aria-label="${label}" tabindex="0">${labelled}</div>`;
  });
}
