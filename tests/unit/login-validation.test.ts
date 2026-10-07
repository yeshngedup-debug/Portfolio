import { describe, expect, it } from 'vitest'
import { DEFAULT_NEXT, INITIAL_LOGIN_STATE, LoginSchema, sanitizeNext } from '@/app/login/validation'

/**
 * The login boundary: the server action parses FormData with LoginSchema
 * before Supabase is contacted, and sanitizeNext is the only gate on the
 * post-login redirect target, so an unvalidated `?next=` can never become
 * an open redirect.
 */
describe('LoginSchema', () => {
  it('accepts a well-formed email and a non-empty password', () => {
    expect(LoginSchema.safeParse({ email: 'admin@example.com', password: 'correct horse' }).success).toBe(true)
  })

  it('trims surrounding whitespace from the email', () => {
    const parsed = LoginSchema.safeParse({ email: '  admin@example.com  ', password: 'correct horse' })
    expect(parsed.success).toBe(true)
    if (parsed.success) expect(parsed.data.email).toBe('admin@example.com')
  })

  it.each([
    [''],
    ['not-an-email'],
    ['admin@'],
    ['@example.com'],
    [null],
    [undefined],
    [42],
  ])('rejects %p as an email and blames the email field', (email) => {
    const parsed = LoginSchema.safeParse({ email, password: 'correct horse' })
    expect(parsed.success).toBe(false)
    if (!parsed.success) {
      expect(parsed.error.issues.some((issue) => issue.path[0] === 'email')).toBe(true)
    }
  })

  it.each([[''], [null], [undefined]])('rejects %p as a password and blames the password field', (password) => {
    const parsed = LoginSchema.safeParse({ email: 'admin@example.com', password })
    expect(parsed.success).toBe(false)
    if (!parsed.success) {
      expect(parsed.error.issues.some((issue) => issue.path[0] === 'password')).toBe(true)
    }
  })
})

describe('sanitizeNext', () => {
  it('keeps same-origin paths, including query strings', () => {
    expect(sanitizeNext('/admin')).toBe('/admin')
    expect(sanitizeNext('/admin/projects?tab=1')).toBe('/admin/projects?tab=1')
    expect(sanitizeNext('/')).toBe('/')
  })

  it('takes the first value when the parameter repeats', () => {
    expect(sanitizeNext(['/login', '/admin'])).toBe('/login')
  })

  it.each([
    ['https://evil.example', 'absolute URL'],
    ['http://evil.example/admin', 'absolute URL with path'],
    ['//evil.example', 'protocol-relative URL'],
    ['///evil.example', 'triple-slash URL'],
    ['/\\evil.example', 'backslash-normalised URL'],
    ['/admin\\..\\..', 'backslash traversal'],
    ['/admin\n', 'embedded newline'],
    ['/admin\t', 'embedded tab'],
    ['admin', 'relative path'],
    ['', 'empty string'],
    ['javascript:alert(1)', 'javascript scheme'],
    [undefined, 'absent parameter'],
    [null, 'null'],
  ])('falls back to the default for %s (%s)', (value: string | null | undefined, _case: string) => {
    expect(sanitizeNext(value)).toBe(DEFAULT_NEXT)
  })

  it('defaults to the login page itself until an admin shell exists', () => {
    // The signed-in panel on /login is the only safe landing spot while
    // /admin is unbuilt; switch this to '/admin' when the shell lands.
    expect(DEFAULT_NEXT).toBe('/login')
  })
})

describe('INITIAL_LOGIN_STATE', () => {
  it('renders as "no attempt yet": failure branch, no errors', () => {
    expect(INITIAL_LOGIN_STATE.ok).toBe(false)
    if (!INITIAL_LOGIN_STATE.ok) {
      expect(INITIAL_LOGIN_STATE.fieldErrors).toEqual({})
      expect(INITIAL_LOGIN_STATE.formError).toBeUndefined()
    }
  })
})
