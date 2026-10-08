'use client'

import { useActionState } from 'react'
import { loginAction } from './actions'
import styles from './login.module.css'
import { INITIAL_LOGIN_STATE } from './validation'

/**
 * Sign-in form. Errors come back from the server action through
 * `useActionState` — no client-side auth logic, so what renders is what
 * the server actually decided (zod schema + Supabase).
 */
export default function LoginForm({ next }: { next: string }) {
  const [state, formAction, pending] = useActionState(loginAction, INITIAL_LOGIN_STATE)
  const fieldErrors = state.ok ? undefined : state.fieldErrors
  const formError = state.ok ? undefined : state.formError

  return (
    <>
      <p className={styles.lede}>sign in to manage the content behind this site.</p>

      <form action={formAction} className={styles.form} noValidate>
        <input type="hidden" name="next" value={next} />

        {formError ? (
          <p role="alert" className={styles.error}>
            {formError}
          </p>
        ) : null}

        <div className={styles.field}>
          <label htmlFor="email" className={`caption ${styles.label}`}>
            email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            required
            aria-invalid={fieldErrors?.email ? true : undefined}
            aria-describedby={fieldErrors?.email ? 'email-error' : undefined}
            className={styles.input}
          />
          {fieldErrors?.email ? (
            <p id="email-error" role="alert" className={styles.error}>
              {fieldErrors.email[0]}
            </p>
          ) : null}
        </div>

        <div className={styles.field}>
          <label htmlFor="password" className={`caption ${styles.label}`}>
            password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            aria-invalid={fieldErrors?.password ? true : undefined}
            aria-describedby={fieldErrors?.password ? 'password-error' : undefined}
            className={styles.input}
          />
          {fieldErrors?.password ? (
            <p id="password-error" role="alert" className={styles.error}>
              {fieldErrors.password[0]}
            </p>
          ) : null}
        </div>

        <button type="submit" className={styles.submit} disabled={pending}>
          {pending ? 'signing in…' : 'sign in'}
        </button>
      </form>

      <p className={`accent-notes ${styles.accent}`}>
        admin access only — your session stays in this browser.
      </p>
    </>
  )
}
