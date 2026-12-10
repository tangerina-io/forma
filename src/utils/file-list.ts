import fileIcon from "../assets/icons/file.svg?raw";
import closeIcon from "../assets/icons/close.svg?raw";
import { fileSize } from "./files.ts";

/** One file of a `FileList`. */
export interface FileItem {
  /** The file's name, as the row shows it. */
  name: string;
  /** Address the name opens. */
  href: string;
  /** The file's size in bytes, shown after its name. Omit to show no size. */
  size?: number;
  /** Accessible label of the link, when its name alone says too little, such as `Download report.pdf, 2 MB`. */
  label?: string;
  /** Opens the address in a new tab, so the page the list is on stays open, such as a chat. */
  newTab?: boolean;
  /** Saves the file instead of opening it. Works only for an address on the page's own site. */
  download?: boolean;
}

const parsed = new Map<string, SVGElement>();

/** An icon from its SVG markup, drawn as `Icon` draws a small one. */
const icon = (markup: string) => {
  let source = parsed.get(markup);
  if (!source) {
    source = new DOMParser().parseFromString(markup, "image/svg+xml")
      .documentElement as unknown as SVGElement;
    parsed.set(markup, source);
  }
  const mark = source.cloneNode(true) as SVGElement;
  mark.setAttribute("aria-hidden", "true");
  mark.setAttribute("class", "icon small");
  return mark;
};

/**
 * Builds one row of a `FileList` as a list item, for a list a script fills. `iconMarkup` is the SVG markup of the icon
 * before the name, imported with `?raw`; the file icon by default.
 */
export function fileItem(
  { name, href, size, label, newTab = false, download = false }: FileItem,
  iconMarkup: string = fileIcon,
) {
  const item = document.createElement("li");
  item.className = "file-list_item";
  const holder = document.createElement("span");
  holder.className = "file-list_icon";
  holder.appendChild(icon(iconMarkup));
  const link = document.createElement("a");
  link.className = "file-list_link underlined-link truncate";
  link.href = href;
  link.textContent = name;
  link.dataset.tooltipOverflow = "";
  if (label) link.ariaLabel = label;
  if (newTab) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
  if (download) link.download = "";
  item.appendChild(holder);
  item.appendChild(link);
  if (size !== undefined) {
    const sizeText = document.createElement("span");
    sizeText.className = "file-list_size color-faded";
    sizeText.textContent = fileSize(size);
    item.appendChild(sizeText);
  }
  return item;
}

/**
 * Builds a file as a chip, its icon then its name, for files a message carries or a field holds. With `remove`, the
 * chip ends in a button that removes it, named by `remove.label`.
 */
export function fileChip(
  name: string,
  remove?: { label: string; onRemove: () => void },
) {
  const chip = document.createElement("li");
  chip.className = "input-chip text-style-small";
  const nameText = document.createElement("span");
  nameText.className = "truncate";
  nameText.textContent = name;
  nameText.dataset.tooltipOverflow = "";
  chip.appendChild(icon(fileIcon));
  chip.appendChild(nameText);
  if (remove) {
    const button = document.createElement("button");
    button.className = "field-icon-button";
    button.type = "button";
    button.ariaLabel = remove.label;
    button.appendChild(icon(closeIcon));
    button.addEventListener("click", remove.onRemove);
    chip.appendChild(button);
  }
  return chip;
}
