import type { Metadata } from 'next'
import Link from 'next/link'
import { createServerSupabase } from '@/lib/supabase/server'
import LoginForm from './login-form'
import LoginMotion from './login-motion'
import SessionPanel from './session-panel'
import styles from './login.module.css'
import { sanitizeNext } from './validation'

export const metadata: Metadata = {
  title: 'Sign in — Yeshey Ngedup CMS',
  description: 'Admin sign-in for the Yeshey Ngedup portfolio CMS.',
  // A credential page must never be indexed or followed.
  robots: { index: false, follow: false },
}

/**
 * Hard bound on the session lookup: getUser() is a network call with no
 * client-side timeout, and a hung Supabase must degrade to "show the
 * form", never stall the render. Every failure — unreachable Supabase,
 * invalid token, lost race — reads as "not signed in"; real problems
 * resurface when the form is submitted.
 */
/**
 * Interaction states per DESIGN.md: LOADING (session lookup 5s bounded), EMPTY (form shown when no session), ERROR (form stays on lookup failure, never stalls), SUCCESS (session panel when signed in), PARTIAL (next-param preserved). Motion: one authored rise/fade only on login panel children; prefers-reduced-motion disables GSAP.
 */
const SESSION_LOOKUP_MS = 5000

async function readSessionEmail(): Promise<string | null> {
  let timer: ReturnType<typeof setTimeout> | undefined
  const bounded = new Promise<null>((resolve) => {
    timer = setTimeout(() => resolve(null), SESSION_LOOKUP_MS)
  })
  const lookup = (async (): Promise<string | null> => {
    try {
      // getUser() verifies the token with Supabase instead of trusting
      // the cookie's claims.
      const supabase = await createServerSupabase()
      const { data, error } = await supabase.auth.getUser()
      return error ? null : (data.user?.email ?? null)
    } catch (error) {
      console.error('[login] session lookup failed', error)
      return null
    }
  })()
  try {
    return await Promise.race([lookup, bounded])
  } finally {
    clearTimeout(timer)
  }
}

/**
 * The CMS login surface. Session state decides the panel: a signed-in
 * visitor gets the "signed in as" card (with continue/sign-out), everyone
 * else gets the form. `src/proxy.ts` has already refreshed any expiring
 * cookie on this request before the page runs.
 */
export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string | string[] | undefined }>
}) {
  const { next: rawNext } = await searchParams
  const next = sanitizeNext(rawNext)
  const email = await readSessionEmail()

  return (
    <main className={styles.page} aria-label="Login page">
      <section className={styles.panel} aria-labelledby="login-heading" role="region">
        <LoginMotion>
          <p className={`caption ${styles.eyebrow}`}>YN Lion · Portfolio CMS</p>
          <h1 id="login-heading" className={styles.headline}>
            {email ? 'Signed in' : 'Sign in'}
          </h1>
          {email ? (
            <SessionPanel email={email} next={next} />
          ) : (
            <LoginForm next={next} />
          )}
          <p className={`caption ${styles.backLink}`}>
            <Link href="/">← Back to the site</Link>
          </p>
        </LoginMotion>
      </section>

      <aside className={styles.hero} aria-hidden="true">
        <span className={styles.shapeCircle} />
        <span className={styles.shapeSemicircle} />
        <span className={styles.shapeTriangle} />
        <span className={styles.shapeDot} />
        <h2 className={styles.heroTitle}>Make It Feel Like Yours.</h2>
        <p className={styles.heroSub}>
          A small, fast content studio for projects, services, and the story
          behind them.
        </p>
      </aside>
    </main>
  )
}
