import { vi } from 'vitest'

/**
 * `next/headers` is export-map-only and request-scoped: `cookies()` throws
 * ``cookies` was called outside a request scope`` outside a request, and a bare
 * `node -e` cannot even import the module. Vitest runs no request scope, so
 * every spec that touches `getSessionUser` / `destroySession` has to mock it.
 *
 * The jar below is a plain module-level `Map` rather than a snapshot, so a test
 * writes the cookie it wants the code under test to read:
 *
 * ```ts
 * setCookie(SESSION_COOKIE, token)   // the caller just logged in
 * clearCookies()                      // the request carried no cookie
 * ```
 *
 * Keyed by cookie name and generic over that name on purpose — `SESSION_COOKIE`
 * lives in `src/server/auth/session.ts`, and importing it from here would pull
 * the module under test in before this mock had registered.
 *
 * All three exports are mocked, not just `cookies`. A partial factory leaves
 * `headers` and `draftMode` undefined, which breaks any other module in the
 * same graph that destructures them, and the failure surfaces far from the
 * cause.
 */
const jar = new Map<string, string>()

/** Reads back what the code under test saw, for assertions on the request side. */
export function getCookie(name: string): string | undefined {
  return jar.get(name)
}

export function setCookie(name: string, value: string): void {
  jar.set(name, value)
}

export function deleteCookie(name: string): void {
  jar.delete(name)
}

export function clearCookies(): void {
  jar.clear()
}

vi.mock('next/headers', () => ({
  cookies: async () => ({
    get: (name: string) => (jar.has(name) ? { name, value: jar.get(name) as string } : undefined),
    getAll: () => [...jar].map(([name, value]) => ({ name, value })),
    has: (name: string) => jar.has(name),
    // Writable so a caller can assert that setting the cookie is the *caller's*
    // job: `createSession` returns the raw token and never touches the store.
    set: (name: string, value: string) => {
      jar.set(name, value)
    },
    delete: (name: string) => {
      jar.delete(name)
    },
  }),
  headers: async () => new Headers(),
  draftMode: async () => ({
    isEnabled: false,
    enable: async () => {},
    disable: async () => {},
  }),
}))
