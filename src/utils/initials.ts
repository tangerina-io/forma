/**
 * The initials `Avatar` shows for an account without a picture: the first letters of the first and last words of its
 * name, uppercased, one letter for a one-word name, and the email's first letter when the name has none.
 */
export function initials(name: string | null | undefined, email = ""): string {
  const words = (name ?? "").trim().split(/\s+/).filter(Boolean);
  const first = (word: string | undefined) => Array.from(word ?? "")[0] ?? "";
  const letters =
    words.length > 1
      ? first(words[0]) + first(words.at(-1))
      : first(words[0]) || first(email.trim());
  return letters.toUpperCase();
}
