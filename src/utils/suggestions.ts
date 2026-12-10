/**
 * Shows a new random pick of a `SuggestionCards` list's cards, as many as it shows, in the order they are written. The
 * list picks once as the page opens; a script picks again when the suggestions come back, such as in a new chat.
 */
export function pickSuggestions(list: HTMLElement): void {
  const items = [...list.children] as HTMLElement[];
  const count = items.filter((item) => !item.hidden).length;
  const picked = new Set<HTMLElement>();
  while (picked.size < count)
    picked.add(items[Math.floor(Math.random() * items.length)]);
  for (const item of items) item.hidden = !picked.has(item);
}
