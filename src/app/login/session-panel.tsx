import Link from 'next/link'
import { logoutAction } from './actions'
import styles from './login.module.css'
import { DEFAULT_NEXT } from './validation'

/**
 * Shown instead of the form when a session already exists — the guard
 * half of the login page: an authenticated visitor can't see credential
 * fields, and gets a way onward (or out) instead.
 */
export default function SessionPanel({ email, next }: { email: string; next: string }) {
  // With no admin shell yet, the default target is this page itself;
  // a Continue button back to it would just look broken.
  const showContinue = next !== DEFAULT_NEXT

  return (
    <>
      <p className={styles.lede}>
        You are signed in as <strong className={styles.email}>{email}</strong>.
      </p>

      <div className={styles.actions}>
        {showContinue ? (
          <Link className={`button ${styles.primary}`} href={next}>
            Continue
          </Link>
        ) : null}
        <form action={logoutAction}>
          <button type="submit" className={styles.secondary}>
            Sign out
          </button>
        </form>
      </div>

      <p className={`accent-notes ${styles.accent}`}>
        Only listed admins can change content.
      </p>
    </>
  )
}
