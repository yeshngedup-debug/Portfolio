/**
 * Runs once when the Next.js server process boots.
 *
 * Sweeps expired sessions so the sessions table does not grow
 * without bound — nothing else calls pruneExpiredSessions().
 * A missing or unmigrated database is not a boot failure (a
 * fresh clone has no dev.db until `npm run setup`), so errors
 * are logged and swallowed.
 */
export async function register() {
  if (process.env.NEXT_RUNTIME !== 'nodejs') return
  try {
    const { pruneExpiredSessions } = await import('@/server/auth/session')
    await pruneExpiredSessions()
  } catch (error) {
    console.error('session prune skipped:', error)
  }
}
