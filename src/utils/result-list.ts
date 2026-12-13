import type { SvgComponent } from "astro/types";
import arrow from "../assets/icons/arrow.svg?raw";

/** One row of a `ResultList`. */
export interface Result {
  /** Address the row opens. */
  href: string;
  /** Where the result lives, from the widest place in, such as a product then a guide. */
  place?: string[];
  /** Imported SVG before the title, for a row that is not a page, such as one that asks the words. Drawn with the
   *  page only: `resultItem` leaves it out. */
  icon?: SvgComponent;
  /** Imported SVG of the key that opens the row, such as the Enter key's, faded at the end of its title. Drawn with
   *  the page only: `resultItem` leaves it out. */
  hint?: SvgComponent;
  /** The result's title, then the part of it that matched, when that is another. */
  title: string[];
  /** Text around the match, as HTML whose only tags are `<mark>` around the matched words. */
  excerpt?: string;
}

let chevron: SVGElement | undefined;

/** Fills a line with the parts of a trail, a chevron between each. The spaces are for screen readers; the flex line hides them. */
const trail = (line: HTMLElement, parts: string[]) => {
  const icon = (chevron ??= new DOMParser().parseFromString(
    arrow,
    "image/svg+xml",
  ).documentElement as unknown as SVGElement);
  parts.forEach((part, index) => {
    if (index > 0) {
      const mark = icon.cloneNode(true) as SVGElement;
      mark.setAttribute("aria-hidden", "true");
      mark.setAttribute("class", "icon small bleed");
      const holder = document.createElement("span");
      holder.className = "result-list_chevron";
      holder.appendChild(mark);
      line.appendChild(document.createTextNode(" "));
      line.appendChild(holder);
      line.appendChild(document.createTextNode(" "));
    }
    const crumb = document.createElement("span");
    crumb.textContent = part;
    line.appendChild(crumb);
  });
};

/** Builds one row of a `ResultList` as a list item, for a list a script fills. */
export function resultItem({ href, place = [], title, excerpt = "" }: Result) {
  const item = document.createElement("li");
  const link = document.createElement("a");
  link.className = "result-list_link";
  link.href = href;
  const placeLine = document.createElement("span");
  placeLine.className = "result-list_place text-style-small";
  trail(placeLine, place);
  const heading = document.createElement("span");
  heading.className = "result-list_title";
  trail(heading, title);
  const text = document.createElement("span");
  text.className = "result-list_excerpt text-style-small";
  text.innerHTML = excerpt;
  link.appendChild(placeLine);
  link.appendChild(heading);
  link.appendChild(text);
  item.appendChild(link);
  return item;
}
