/**
 * One of the dev server's local addresses (`.env.development`), or `undefined` in a build, where the real addresses
 * apply. Each is read by its full name only: once the bare object is named anywhere in this file, even in a comment,
 * the build writes every variable of its machine whose name appears here into the site.
 */
function local(read: () => string | undefined): string | undefined {
  try {
    return read();
  } catch {
    return undefined;
  }
}

/** The Tangerina website. */
export const HOME_URL =
  local(() => import.meta.env.PUBLIC_HOME_URL) ?? "https://tangerina.io";
/** Tangerina Help, where each product's documentation lives. */
export const HELP_URL =
  local(() => import.meta.env.PUBLIC_HELP_URL) ?? "https://help.tangerina.io";
/** Tangerina Account, where customers subscribe, buy their licenses and find their keys. */
export const ACCOUNT_URL =
  local(() => import.meta.env.PUBLIC_ACCOUNT_URL) ??
  "https://account.tangerina.io";
