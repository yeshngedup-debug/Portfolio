/**
 * Pure mapping between auth failures / validation issues and the copy the
 * browser is allowed to see. Lives outside `actions.ts` because a
 * `'use server'` module may only export async functions — and because the
 * branch logic decides what a failed attempt can reveal, so it is unit
 * tested directly (tests/unit/auth-errors.test.ts).
 */

/**
 * Credential-safe copy for sign-in failures. The detailed error (status,
 * code, message) goes to the server log only — echoing it to the browser
 * would tell an attacker which step of the attempt failed (wrong email vs
 * wrong password vs unconfirmed account).
 */
export function describeAuthFailure(status: number | undefined, code: string | undefined): string {
  if (status === 429 || code === 'over_request_rate_limit' || code === 'over_email_send_rate_limit') {
    return 'Too many attempts. Wait a few minutes and try again.'
  }
  // No email_not_confirmed branch: a distinct message there would let an
  // attacker enumerate registered-but-unconfirmed accounts. Every other
  // credential failure collapses into one generic sentence.
  if (code === 'invalid_credentials' || status === 400) return 'Invalid email or password.'
  if ((status ?? 0) >= 500) return 'The sign-in service is unavailable. Try again shortly.'
  return 'Something went wrong. Please try again.'
}

/** Fold zod issues into the ActionResult field-error shape. */
export function collectFieldErrors(
  issues: readonly { path: readonly PropertyKey[]; message: string }[],
): Record<string, string[]> {
  const fieldErrors: Record<string, string[]> = {}
  for (const issue of issues) {
    const key = String(issue.path[0] ?? 'form')
    ;(fieldErrors[key] ??= []).push(issue.message)
  }
  return fieldErrors
}
