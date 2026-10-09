'use server'

import { redirect } from 'next/navigation'
import { headers } from 'next/headers'
import { fail } from '@/lib/action-result'
import { createServerSupabase } from '@/lib/supabase/server'
import { checkRateLimit } from '@/lib/rate-limit'
import { collectFieldErrors, describeAuthFailure } from './auth-errors'
import { LoginSchema, sanitizeNext, type LoginState } from './validation'

/**
 * Validates, signs in, redirects. Runs as a server action on purpose: the
 * page CSP pins `connect-src 'self'`, so a browser-side call to
 * *.supabase.co would be blocked — fetching from here keeps the auth
 * exchange server-side and out of the page entirely.
 */
export async function loginAction(_prev: LoginState, formData: FormData): Promise<LoginState> {
  // Rate limiting to prevent brute-force attacks on the login endpoint
  const h = await headers()
  const ip = (
    h.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    h.get('x-real-ip') ??
    'unknown'
  )
  const rateOk = await checkRateLimit(ip)
  if (!rateOk.allowed) {
    return { ok: false, fieldErrors: {}, formError: `Too many login attempts. Please try again in ${rateOk.retryAfter || 15} seconds.` }
  }

  const parsed = LoginSchema.safeParse({
    email: formData.get('email'),
    password: formData.get('password'),
  })
  if (!parsed.success) return fail(collectFieldErrors(parsed.error.issues))

  // Resolved before anything can throw so the redirect below is reachable
  // on every success path, and re-checked even though the page already
  // sanitised it: hidden inputs are client-editable.
  const next = sanitizeNext(formData.get('next'))

  try {
    const supabase = await createServerSupabase()
    const { data, error } = await supabase.auth.signInWithPassword({
      email: parsed.data.email,
      password: parsed.data.password,
    })
    if (error) {
      // Context stays on the server; the browser gets describeAuthFailure.
      console.error('[login] sign-in rejected', {
        status: error.status,
        code: error.code,
        message: error.message,
      })
      return fail({}, describeAuthFailure(error.status, error.code))
    }
    if (!data.user) return fail({}, 'Something went wrong. Please try again.')
  } catch (error) {
    console.error('[login] unexpected sign-in failure', error)
    return fail({}, 'Something went wrong. Please try again.')
  }

  // Outside the try on purpose: redirect() signals with a NEXT_REDIRECT
  // throw that must reach the framework, not be swallowed by the catch.
  redirect(next)
}

/** Ends the session even if revocation fails — a stale panel is worse. */
export async function logoutAction(): Promise<void> {
  try {
    const supabase = await createServerSupabase()
    const { error } = await supabase.auth.signOut()
    if (error) {
      console.error('[logout] sign-out rejected', {
        status: error.status,
        code: error.code,
        message: error.message,
      })
    }
  } catch (error) {
    console.error('[logout] unexpected sign-out failure', error)
  }
  redirect('/login')
}
