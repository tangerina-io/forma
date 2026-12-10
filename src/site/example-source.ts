/**
 * An example file's text as a reader's site would write it. The examples import the package's files by relative path,
 * as every file here does; a reader's site imports them by the package's name.
 */
export const shownSource = (raw: string) =>
  raw
    .replace(
      /(["'])(?:\.\.\/)+(components|assets|utils|styles)\//g,
      "$1@tangerina-io/design/$2/",
    )
    .trim();
