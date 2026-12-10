/** The attributes a field takes while it is the one a `Form`'s `problem` is about. */
export type ProblemAttributes =
  | { "aria-invalid": "true"; "aria-describedby": string }
  | Record<string, never>;

/**
 * Marks a field of the native `Form` named `formName` as the one its problem is about, when `show` is truthy: the
 * field is invalid and reads the form's problem notice, `<formName>-problem`, as its description. Spread it on the
 * field, which adds its own help to that description.
 */
export function problemAttributes(
  formName: string,
  show: boolean | string | null | undefined,
): ProblemAttributes {
  return show
    ? { "aria-invalid": "true", "aria-describedby": `${formName}-problem` }
    : {};
}
