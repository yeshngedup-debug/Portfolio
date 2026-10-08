import Link from 'next/link'
import { logoutAction } from './actions'
import styles from './login.module.css'

/**
 * Shown instead of the form when a session already exists — the guard
 * half of the login page: an authenticated visitor can't see credential
 * fields, and gets a way onward (or out) instead.
 */
export default function SessionPanel({ email, next }: { email: string; next: string }) {
  // Continue appears whenever the redirect target is somewhere useful
  // (the default, /admin, qualifies).
  const showContinue = next !== '/login'

  return (
    <>
      <p className={styles.lede}>
        you are signed in as <strong className={styles.email}>{email}</strong>.
      </p>

      <div className={styles.actions}>
        {showContinue ? (
          <Link className={`button ${styles.primary}`} href={next}>
            continue
          </Link>
        ) : null}
        <form action={logoutAction}>
          <button type="submit" className={styles.secondary}>
            sign out
          </button>
        </form>
      </div>

      <p className={`accent-notes ${styles.accent}`}>
        only listed admins can change content.
      </p>
    </>
  )
}
