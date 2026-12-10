type Slots = {
  has(name: string): boolean;
  render(name: string): Promise<string>;
};

/**
 * Ignores empty and comment-only slots. Call it only when the component renders (`render ? await slotContent(…) : ""`):
 * Astro writes each component's script once per page, where that component first renders, so a slot rendered and then
 * dropped takes its components' scripts with it.
 */
export async function slotContent(
  slots: Slots,
  name = "default",
): Promise<string> {
  if (!slots.has(name)) return "";
  const html = await slots.render(name);
  return html.replace(/<!--[\s\S]*?-->/g, "").trim();
}
