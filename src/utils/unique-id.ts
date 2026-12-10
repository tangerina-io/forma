let count = 0;

/** Creates stable page IDs. */
export function uid(prefix: string): string {
  return `${prefix}-${++count}`;
}
