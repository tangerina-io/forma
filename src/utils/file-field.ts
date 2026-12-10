import { carriesFiles, fileSize, guardPageDrops } from "./files.ts";

/** Why a file is refused: `reason` shows on its row, `problem` follows its name where the field states the problem. */
export type FileRefusal = { reason: string; problem: string };

/** A site's own rules for the files a `FileField` takes, so the browser judges them as the site's server does. */
export type FileRules = {
  /** The name a file is listed and announced by, as the server keeps it. */
  name?: (name: string) => string;
  /** Why the server refuses a file of this name, or `undefined` when it takes it. */
  refusal?: (name: string) => FileRefusal | undefined;
  /** The extension a pasted picture of this type is named with, or `undefined` to name it without one. */
  extension?: (type: string) => string | undefined;
};

/** What a row says of a file whose bytes cannot be read (a dropped folder, a file moved since it was chosen). */
const UNREADABLE_REASON = "This file cannot be read.";

/**
 * Where a file's check stands: being checked, taken or refused by the rules, or never read because the file alone is
 * past the limit, which the total already refuses.
 */
type Check = "checking" | "accepted" | "refused" | "unreadable" | "unread";

/** Whether a check stops the form: a refused file, or a file that cannot be read. */
const blocks = (check: Check) => check === "refused" || check === "unreadable";

type Attachment = {
  file: File;
  name: string;
  row: HTMLLIElement;
  reason: HTMLElement;
  remove: HTMLButtonElement;
  check: Check;
  refusal?: FileRefusal;
};

/** The same file chosen again, by its name, size and date, as the chooser has no other way to tell. */
const sameAttachment = (first: File, second: File) =>
  first.name === second.name &&
  first.size === second.size &&
  first.lastModified === second.lastModified;

/** The extension of the picture types every browser can show, for a field with no rules of its own. */
const pictureExtension = (type: string) =>
  /^image\/(png|jpeg|gif|webp)$/.exec(type)?.[1];

let rows = 0;

/**
 * Binds a `FileField` (its `file-field_wrap`): choosing, dropping and pasting files, their rows, the total line under
 * them and what a screen reader hears, with `rules` from the site. The field's own script binds every field without a
 * `rules` name; a site binds the ones it named with its rules.
 */
export function bindFileField(wrap: HTMLElement, rules: FileRules = {}): void {
  const {
    name: keptName = (name: string) => name,
    refusal: refusalOf = () => undefined,
    extension = pictureExtension,
  } = rules;
  const input = wrap.querySelector<HTMLInputElement>(".file-field_input");
  const list = wrap.querySelector<HTMLElement>(".file-field_list");
  const total = wrap.querySelector<HTMLElement>(".file-field_total");
  const announcer = wrap.querySelector<HTMLElement>(
    "[data-file-field-announce]",
  );
  const template = wrap.querySelector<HTMLTemplateElement>(
    ".file-field_template",
  );
  const form = input?.form;
  if (!input || !list || !total || !announcer) return;
  if (!template || !form) return;

  const maximumFiles = Number(wrap.dataset.maximumFiles || Infinity);
  const maximumBytes = Number(wrap.dataset.maximumBytes || Infinity);

  /** What the field and the live region say of a file whose check stops the form, after its name. */
  const problemText = (attachment: Attachment) =>
    attachment.check === "unreadable"
      ? "cannot be read. Remove it."
      : (attachment.refusal?.problem ?? "");

  async function checkAttachment(attachment: Attachment): Promise<Check> {
    // The total already refuses it, so its row says nothing of its kind.
    if (attachment.file.size > maximumBytes) return "unread";
    try {
      // One byte is enough to show the file can be read at all.
      await attachment.file.slice(0, 1).arrayBuffer();
      attachment.refusal = refusalOf(attachment.file.name);
      return attachment.refusal ? "refused" : "accepted";
    } catch {
      // A dropped folder, or a file moved since it was chosen, has no bytes to read, and the server could keep neither.
      return "unreadable";
    }
  }

  const attachments: Attachment[] = [];
  let pasted = 0;
  // Set when a submission waited for checks still running, so it goes on once they end.
  let waiting = false;
  // The button that started the last submission, so one that waited is sent by it and it shows its spinner.
  let submitter: HTMLButtonElement | HTMLInputElement | null = null;
  // Enter in a text field submits through a click on the form's default button, so this sees that too.
  form.addEventListener(
    "click",
    (event) => {
      const button =
        event.target instanceof Element
          ? event.target.closest<HTMLButtonElement | HTMLInputElement>(
              'button, input[type="submit"], input[type="image"]',
            )
          : null;
      if (button && button.form === form && button.type === "submit") {
        submitter = button;
      }
    },
    true,
  );
  // Typing after a submission stopped means the message changed, so it waits for Send again.
  form.addEventListener("input", (event) => {
    if (event.target !== input) waiting = false;
  });

  // Emptied first, so the same words said twice in a row are read out again.
  let announced = 0;
  const announce = (text: string) => {
    announcer.textContent = "";
    window.clearTimeout(announced);
    announced = window.setTimeout(() => {
      announcer.textContent = text;
    }, 100);
  };

  /** The line under the list: how much the attachments hold of the limit, and whether that is past it. */
  const totalLine = () => {
    const bytes = attachments.reduce((sum, { file }) => sum + file.size, 0);
    // In the server's order: the count first, then the size.
    if (attachments.length > maximumFiles) {
      return {
        text: `${attachments.length} of ${maximumFiles} attachments. Remove some attachments.`,
        past: true,
      };
    }
    const sizes = Number.isFinite(maximumBytes)
      ? `${fileSize(bytes)} of ${fileSize(maximumBytes)}`
      : fileSize(bytes);
    return bytes > maximumBytes
      ? { text: `${sizes}. Remove some attachments.`, past: true }
      : { text: sizes, past: false };
  };

  // The real field always holds the attachments shown, so the form's native post sends them.
  const sync = () => {
    const transfer = new DataTransfer();
    for (const { file } of attachments) transfer.items.add(file);
    input.files = transfer.files;
    list.hidden = attachments.length === 0;
    total.hidden = attachments.length === 0;
    const line = totalLine();
    // The field's description reads the line even while it is hidden, so it is emptied with the list.
    total.textContent = attachments.length === 0 ? "" : line.text;
    total.classList.toggle("is-invalid", line.past);
    // Faded like the help under it, until it states a problem, whose color a fade would make too faint to read.
    total.classList.toggle("color-faded", !line.past);
    for (const attachment of attachments) {
      attachment.row.classList.toggle("is-invalid", blocks(attachment.check));
      attachment.reason.textContent =
        attachment.check === "refused"
          ? (attachment.refusal?.reason ?? "")
          : attachment.check === "unreadable"
            ? UNREADABLE_REASON
            : "";
    }
    const refused = attachments.find(({ check }) => blocks(check));
    input.setCustomValidity(
      refused
        ? `${refused.name} ${problemText(refused)}`
        : line.past
          ? line.text
          : attachments.some(({ check }) => check === "checking")
            ? "Wait while the attachments are checked."
            : "",
    );
  };

  /** Gives the focus to the first problem, as a stopped submission does. */
  const focusProblem = () => {
    const refused = attachments.find(({ check }) => blocks(check));
    if (refused) refused.remove.focus();
    else if (total.classList.contains("is-invalid")) total.focus();
  };

  const remove = (attachment: Attachment) => {
    const index = attachments.indexOf(attachment);
    if (index < 0) return;
    // Send was pressed for the attachments as they were; once they change, sending waits for Send again.
    waiting = false;
    attachments.splice(index, 1);
    attachment.row.remove();
    sync();
    // The focus stays in the list, on the row that took this one's place, or goes back to the chooser.
    const next = attachments[index] ?? attachments[index - 1];
    if (next) next.remove.focus();
    else input.focus();
    announce(`Removed ${attachment.name}.`);
  };

  const add = async (chosen: readonly File[]) => {
    const added: Attachment[] = [];
    const skipped: string[] = [];
    for (const file of chosen) {
      if (attachments.some((kept) => sameAttachment(kept.file, file))) {
        skipped.push(keptName(file.name));
        continue;
      }
      const row = template.content.firstElementChild?.cloneNode(true);
      if (!(row instanceof HTMLLIElement)) continue;
      const nameText = row.querySelector<HTMLElement>(".file-field_name");
      const size = row.querySelector<HTMLElement>(".file-field_size");
      const reason = row.querySelector<HTMLElement>(".file-field_reason");
      const button = row.querySelector<HTMLButtonElement>(".file-field_remove");
      if (!nameText || !size || !reason || !button) continue;
      const name = keptName(file.name);
      nameText.textContent = name;
      size.textContent = fileSize(file.size);
      rows += 1;
      reason.id = `file-field-reason-${rows}`;
      button.setAttribute("aria-label", `Remove ${name}`);
      button.setAttribute("aria-describedby", reason.id);
      const attachment: Attachment = {
        file,
        name,
        row,
        reason,
        remove: button,
        check: "checking",
      };
      button.addEventListener("click", () => remove(attachment));
      attachments.push(attachment);
      list.appendChild(row);
      added.push(attachment);
    }
    // A choice in the chooser replaced the field's files with itself alone, so they are written back even when
    // nothing new was added.
    sync();
    // A file chosen again adds no row, so only these words say the choice was received.
    const already =
      skipped.length === 0
        ? ""
        : skipped.length === 1
          ? `${skipped[0]} is already attached.`
          : `${skipped.length} attachments are already attached.`;
    if (added.length === 0) {
      if (already) announce(already);
      return;
    }
    // Send was pressed for the attachments as they were; once they change, sending waits for Send again.
    waiting = false;
    // One file at a time, in the order chosen; one removed meanwhile is not read.
    for (const attachment of added) {
      if (!attachments.includes(attachment)) continue;
      attachment.check = await checkAttachment(attachment);
    }
    sync();
    // A submission that waited goes on once every check ends well, or stops at the first problem found.
    if (waiting && input.validity.valid) {
      waiting = false;
      form.requestSubmit(
        submitter?.isConnected && !submitter.disabled ? submitter : null,
      );
    } else if (
      waiting &&
      !attachments.some(({ check }) => check === "checking")
    ) {
      waiting = false;
      focusProblem();
    }
    const kept = added.filter((attachment) => attachments.includes(attachment));
    if (kept.length === 0) return;
    const words = [
      kept.length === 1
        ? `Added ${kept[0].name}.`
        : `Added ${kept.length} attachments.`,
      ...kept
        .filter(({ check }) => blocks(check))
        .map((attachment) => `${attachment.name} ${problemText(attachment)}`),
    ];
    const line = totalLine();
    if (line.past) words.push(line.text);
    if (already) words.push(already);
    announce(words.join(" "));
  };

  input.addEventListener("change", () => add([...(input.files ?? [])]));

  // The browser stops a submission while the field holds a problem; the first problem takes the focus, without the
  // browser's own note, which would point at the hidden field.
  input.addEventListener("invalid", (event) => {
    event.preventDefault();
    const problem =
      attachments.some(({ check }) => blocks(check)) ||
      total.classList.contains("is-invalid");
    if (problem) focusProblem();
    // Only a submission that nothing but the running checks stopped goes on by itself once they end.
    else if (
      [...form.elements].every(
        (element) =>
          element === input ||
          !(element as HTMLInputElement).willValidate ||
          (element as HTMLInputElement).validity.valid,
      )
    ) {
      waiting = true;
    }
  });

  guardPageDrops();

  let depth = 0;
  const dragging = (on: boolean) => {
    wrap.classList.toggle("is-dragging", on);
  };
  // The whole field takes a drop, not the box alone, so a file let go a little off the box, on the list or the help,
  // still lands. Entering a child leaves its parent first, so only the last leave ends the drag. No node is replaced
  // during a drag, or a leave sent to it would never reach the field.
  wrap.addEventListener("dragenter", (event) => {
    if (!carriesFiles(event)) return;
    event.preventDefault();
    depth += 1;
    dragging(true);
  });
  wrap.addEventListener("dragover", (event) => {
    if (!carriesFiles(event) || !event.dataTransfer) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = "copy";
  });
  wrap.addEventListener("dragleave", () => {
    depth = Math.max(0, depth - 1);
    if (depth === 0) dragging(false);
  });
  wrap.addEventListener("drop", (event) => {
    if (!carriesFiles(event)) return;
    event.preventDefault();
    depth = 0;
    dragging(false);
    add([...(event.dataTransfer?.files ?? [])]);
  });

  const paste = (event: ClipboardEvent) => {
    const data = event.clipboardData;
    if (!data) return;
    const pictures = [...data.files].filter((file) =>
      file.type.startsWith("image/"),
    );
    // Copied cells or formatted text carry a picture of themselves beside their text, and the text is what was meant.
    if (pictures.length === 0 || data.types.includes("text/plain")) return;
    event.preventDefault();
    add(
      pictures.map((picture) => {
        pasted += 1;
        // A picture of a type of no known extension (a TIFF, a BMP) is named without one, kept as an unknown file.
        const known = extension(picture.type);
        const name = `Pasted image ${pasted}${known ? `.${known}` : ""}`;
        return new File([picture], name, {
          type: picture.type,
        });
      }),
    );
  };
  wrap.addEventListener("paste", paste);
  const source = wrap.dataset.pasteFrom
    ? form.elements.namedItem(wrap.dataset.pasteFrom)
    : null;
  if (source instanceof HTMLElement) source.addEventListener("paste", paste);

  // A browser that brings the chosen files back on reload lists them too.
  if (input.files?.length) add([...input.files]);
}
