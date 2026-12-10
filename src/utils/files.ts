/** Whether a drag carries files, not text or a link dragged from a page. */
export function carriesFiles(event: DragEvent): boolean {
  return event.dataTransfer?.types.includes("Files") ?? false;
}

const besides: (() => void)[] = [];

/**
 * Keeps a file let go anywhere on the page but a drop area from opening in place of the page, which would lose what was
 * typed. A drop area takes its files by preventing the drag's default itself. `beside` runs each time files are dragged
 * over or let go outside every drop area, such as to end a drop area's mark whose leave never came.
 */
export function guardPageDrops(beside?: () => void): void {
  if (besides.length === 0) {
    window.addEventListener("dragover", (event) => {
      if (event.defaultPrevented || !carriesFiles(event)) return;
      event.preventDefault();
      if (event.dataTransfer) event.dataTransfer.dropEffect = "none";
      for (const run of besides) run();
    });
    window.addEventListener("drop", (event) => {
      if (!carriesFiles(event)) return;
      event.preventDefault();
      for (const run of besides) run();
    });
  }
  besides.push(beside ?? (() => {}));
}

/**
 * A size in binary units, as lists and emails show it: "512 bytes", "1 byte", "1.4 KB", "10 MB", with at most one
 * decimal, in en-US.
 */
export function fileSize(bytes: number): string {
  if (bytes < 1024)
    return `${bytes.toLocaleString("en-US")} ${bytes === 1 ? "byte" : "bytes"}`;
  const units = ["KB", "MB", "GB"];
  let value = bytes / 1024;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit += 1;
  }
  return `${value.toLocaleString("en-US", { maximumFractionDigits: 1 })} ${units[unit]}`;
}
