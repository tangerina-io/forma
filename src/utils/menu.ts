/** A menu bound by `bindMenu`: a toggle and the panel of items it opens. */
export type Menu = {
  /** Opens the menu, closing any other, and moves focus to its first item when `focus` is set. */
  open: (focus?: boolean) => void;
  /** Closes the menu, and moves focus back to its toggle when `focus` is set. */
  close: (focus?: boolean) => void;
  /** Whether the menu is open. */
  isOpen: () => boolean;
};

/** How a menu bound by `bindMenu` behaves beyond the menu pattern itself. */
export type MenuOptions = {
  /** Runs as the menu opens, before it shows, such as to place its panel. */
  place?: () => void;
  /** From 48rem up, a mouse over the menu opens it and leaving it closes it. Touch and keyboard still use the toggle. */
  hover?: boolean;
  /** Keeps the menu open against a press outside and the mouse leaving, such as while an item's work runs. */
  holdOpen?: () => boolean;
};

type Bound = Menu & {
  wrap: HTMLElement;
  holdOpen: () => boolean;
};

const bound: Bound[] = [];

// One listener on the page serves every menu.
function listen(): void {
  // Pressed, not clicked: an item that opens another menu does so on its click, after this has run.
  document.addEventListener("pointerdown", (event) => {
    const target = event.target;
    if (!(target instanceof Node)) return;
    for (const menu of bound) {
      if (menu.isOpen() && !menu.holdOpen() && !menu.wrap.contains(target)) {
        menu.close();
      }
    }
  });
  // On the document, since Safari and Firefox on macOS leave focus on the page when a toggle is clicked.
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const open = bound.find((menu) => menu.isOpen());
    open?.close(open.wrap.contains(document.activeElement));
  });
}

/**
 * Binds a menu: a toggle and, inside `wrap`, a `role="menu"` list of `menuitem` rows, usually in a `menu-panel`. The
 * toggle opens and closes it, a key on the toggle also moves into it, the arrow keys, Home and End move through its
 * items, and Escape, a press outside or focus leaving closes it. `wrap` gets the class `open` and the toggle
 * `aria-expanded` while it is open, which opens a `menu-panel` inside it.
 */
export function bindMenu(
  wrap: HTMLElement,
  toggle: HTMLElement,
  options: MenuOptions = {},
): Menu {
  if (bound.length === 0) listen();
  const { place, hover = false, holdOpen = () => false } = options;
  const items = () =>
    [...wrap.querySelectorAll<HTMLElement>('[role^="menuitem"]')].filter(
      (item) => !item.closest("[hidden]"),
    );
  const list = wrap.querySelector<HTMLElement>('[role="menu"]');
  // Out of reach at once while it closes: its fade would otherwise leave its items to Tab, then drop the focus.
  const set = (open: boolean) => {
    wrap.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    if (list) list.inert = !open;
  };
  const menu: Bound = {
    wrap,
    holdOpen,
    isOpen: () => wrap.classList.contains("open"),
    open: (focus = false) => {
      for (const other of bound) if (other !== menu) other.close();
      if (!menu.isOpen()) place?.();
      set(true);
      if (focus) items()[0]?.focus();
    },
    close: (focus = false) => {
      if (!menu.isOpen()) return;
      set(false);
      if (focus) toggle.focus();
    },
  };
  bound.push(menu);
  set(false);

  const hoverable = window.matchMedia("(hover: hover) and (width >= 48rem)");
  if (hover) {
    let leaving: number | undefined;
    wrap.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "touch" || !hoverable.matches) return;
      window.clearTimeout(leaving);
      menu.open();
    });
    wrap.addEventListener("pointerleave", (event) => {
      if (event.pointerType === "touch" || !hoverable.matches) return;
      window.clearTimeout(leaving);
      leaving = window.setTimeout(() => {
        if (!holdOpen()) menu.close();
      }, 150);
    });
  }

  // A click leaves the focus on the toggle; a key (a click with no pointer) moves into the menu, as in a menu bar.
  toggle.addEventListener("click", (event) => {
    const pointer = event.detail !== 0;
    // A mouse click keeps open what the hover just opened, instead of closing it.
    if (hover && pointer && hoverable.matches) menu.open();
    else if (menu.isOpen()) menu.close();
    else menu.open(!pointer);
  });
  toggle.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    menu.open();
    const list = items();
    list[event.key === "ArrowDown" ? 0 : list.length - 1]?.focus();
  });
  wrap.addEventListener("keydown", (event) => {
    if (!menu.isOpen()) return;
    const list = items();
    const from = list.findIndex((item) => item === event.target);
    if (from === -1) return;
    const to = {
      ArrowDown: (from + 1) % list.length,
      ArrowUp: (from - 1 + list.length) % list.length,
      Home: 0,
      End: list.length - 1,
    }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    list[to].focus();
  });
  wrap.addEventListener("focusout", (event) => {
    const next = event.relatedTarget;
    if (next instanceof Node && !wrap.contains(next)) menu.close();
  });
  return menu;
}
