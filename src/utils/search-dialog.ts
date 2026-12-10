import type { Result } from "./result-list.ts";

/**
 * The event a `SearchDialog` gets for each search, with a `SearchRequest` as its detail. The page's search engine
 * listens on the dialog's root and answers through `respond`; a dialog nobody answers shows only its action row.
 */
export const SEARCH_EVENT = "search-dialog-search";

/**
 * The event a `SearchDialog` gets when the user removes its scope chip. The chip hides after it, unless a listener
 * calls `preventDefault()`.
 */
export const SCOPE_REMOVE_EVENT = "search-dialog-scope-remove";

/** The event that makes an open `SearchDialog` search again, with `{ because }` as its detail; see `searchAgain`. */
export const SEARCH_AGAIN_EVENT = "search-dialog-search-again";

/** What a search found. */
export interface SearchFound {
  /** The results to list, best first. */
  results: Result[];
  /** How many results there are in all, which the link to every result counts. */
  total: number;
  /** What to say under the field instead of results, such as that none were found. */
  status?: string;
  /** What a screen reader hears once the results show. Defaults to `status`. */
  announce?: string;
}

/** The answer to one search. */
export interface SearchAnswer {
  /** Address of the action row for this query, when it needs more than the query as `q`. */
  actionHref?: string;
  /** Address of the page that lists every result for this query, when it needs more than the query as `q`. */
  allHref?: string;
  /** The results. Resolves to `undefined` to leave the ones shown as they are. */
  found: Promise<SearchFound | undefined>;
}

/** The detail of a `SEARCH_EVENT`. */
export interface SearchRequest {
  /** The words searched for, trimmed. Never empty. */
  query: string;
  /** Aborted once a newer search begins, whose answer replaces this one. */
  signal: AbortSignal;
  /** Gives the answer. Call it while the event is dispatched, so the links are right before the results arrive. */
  respond(answer: SearchAnswer): void;
}

/**
 * Shows what a `SearchDialog` keeps to, such as a product's version, as a chip in its field; with no `name`, hides
 * the chip.
 */
export const showScope = (dialog: Element, name?: string) => {
  const scope = dialog.querySelector<HTMLElement>(".search-dialog_scope");
  const scopeName = dialog.querySelector<HTMLElement>(
    ".search-dialog_scope-name",
  );
  const remove = dialog.querySelector(".search-dialog_scope-remove");
  const input = dialog.querySelector(".search-dialog_input");
  if (!scope || !scopeName || !remove || !input) return;
  scope.hidden = !name;
  if (name) {
    scopeName.textContent = name;
    remove.setAttribute("aria-label", `Remove scope ${name}`);
    input.setAttribute("aria-describedby", scopeName.id);
  } else input.removeAttribute("aria-describedby");
};

/**
 * Makes a `SearchDialog` search again if it is open, as when what it keeps to changed. `because` is said to a screen
 * reader before the new results.
 */
export const searchAgain = (dialog: Element, because?: string) =>
  dialog.dispatchEvent(
    new CustomEvent(SEARCH_AGAIN_EVENT, { detail: { because } }),
  );
