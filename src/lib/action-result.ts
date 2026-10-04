/**
 * Server actions return this discriminated union (spec §9) so forms
 * can render field errors and a form-level error inline via
 * `useActionState`. `ok` carries the payload; `fail` never does.
 */
export type ActionResult<T> =
  | { ok: true; data: T }
  | {
      ok: false
      fieldErrors: Record<string, string[]>
      formError?: string
    }

export function ok<T>(data: T): ActionResult<T> {
  return { ok: true, data }
}

export function fail(
  fieldErrors: Record<string, string[]>,
  formError?: string,
): ActionResult<never> {
  return { ok: false, fieldErrors, formError }
}
