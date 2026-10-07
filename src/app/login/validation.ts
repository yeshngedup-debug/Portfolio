import { z } from 'zod'
import type { ActionResult } from '@/lib/action-result'

/**
 * Credentials accepted by the CMS sign-in form. The schema is the boundary:
 * the server action parses the FormData with it before Supabase is ever
 * contacted, so malformed input never reaches the auth API.
 */
export const LoginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'Enter your email address.')
    .email('Enter a valid email address.'),
  password: z.string().min(1, 'Enter your password.'),
})

/**
 * Where to send the browser after a successful sign-in.
 *
 * Only same-origin absolute paths survive `sanitizeNext`: an unvalidated
 * `?next=` from the query string is an open redirect
 * (`?next=https://evil.example` would otherwise hand the user straight
 * to a phishing page after a legitimate login).
 *
 * '/login' is the interim default because it renders the signed-in panel —
 * the only safe landing spot while /admin does not exist yet. Switch this
 * to '/admin' when the admin shell lands.
 */
export const DEFAULT_NEXT = '/login'

/**
 * Allowlist for the post-login redirect target. Accepts anything the
 * framework passes through (`searchParams` strings/arrays, `FormData`
 * entries) and only ever returns a same-origin absolute path.
 */
export function sanitizeNext(value: unknown): string {
  const raw = Array.isArray(value) ? value[0] : value
  if (typeof raw !== 'string') return DEFAULT_NEXT
  // Must read as one path: no scheme (https:…), no protocol-relative
  // host (//evil.example), no backslash trickery (browsers normalise
  // "/\evil.example" to "//evil.example"), no control characters.
  if (!raw.startsWith('/') || raw.startsWith('//')) return DEFAULT_NEXT
  if (raw.includes('\\')) return DEFAULT_NEXT
  for (const char of raw) {
    const code = char.charCodeAt(0)
    if (code < 0x20 || code === 0x7f) return DEFAULT_NEXT
  }
  return raw
}

/**
 * State `loginAction` feeds back through `useActionState`. The success
 * branch never renders — a successful sign-in redirects instead — but the
 * union keeps the form's error reads type-safe.
 */
export type LoginState = ActionResult<void>

/** No attempt yet: no field errors, no form-level error. */
export const INITIAL_LOGIN_STATE: LoginState = { ok: false, fieldErrors: {} }
