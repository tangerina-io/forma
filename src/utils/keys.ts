/**
 * The keys of a combination such as `Ctrl+Shift+K`, split at each `+` and trimmed. A `+` with nothing on one side is
 * the `+` key itself, so `Ctrl++` is Ctrl and `+`, and `+` alone is the one key `+`. A text with no `+` is one key.
 * The text may hold HTML, such as an icon: a `+` inside a tag stays in its key.
 */
export function comboKeys(text: string): string[] {
  const parts = [""];
  for (const piece of text.split(/(<[^>]*>)/)) {
    if (piece.startsWith("<")) {
      parts[parts.length - 1] += piece;
      continue;
    }
    const [first = "", ...rest] = piece.split("+");
    parts[parts.length - 1] += first;
    parts.push(...rest);
  }
  const trimmed = parts.map((part) => part.trim());
  const keys: string[] = [];
  for (let index = 0; index < trimmed.length; index++) {
    const part = trimmed[index]!;
    if (part) {
      keys.push(part);
      continue;
    }
    // The empty part on the `+` key's other side belongs to the same key, or `Ctrl++` would end with a third key.
    keys.push("+");
    if (trimmed[index + 1] === "") index++;
  }
  return text.trim() ? keys : [];
}
