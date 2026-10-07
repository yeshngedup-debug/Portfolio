import { describe, expect, it } from 'vitest'
import { collectFieldErrors, describeAuthFailure } from '@/app/login/auth-errors'

/**
 * The copy branch: these strings decide what an attacker can learn from
 * a failed attempt, so every branch is pinned here rather than only
 * being reachable through a live Supabase call.
 */
describe('describeAuthFailure', () => {
  it('throttles without exposing the limit thresholds', () => {
    expect(describeAuthFailure(429, undefined)).toMatch(/Too many attempts/)
    expect(describeAuthFailure(400, 'over_request_rate_limit')).toMatch(/Too many attempts/)
    expect(describeAuthFailure(400, 'over_email_send_rate_limit')).toMatch(/Too many attempts/)
  })

  it('collapses credential failures into one enumeration-safe sentence', () => {
    const generic = 'Invalid email or password.'
    expect(describeAuthFailure(400, 'invalid_credentials')).toBe(generic)
    expect(describeAuthFailure(400, undefined)).toBe(generic)
    // email_not_confirmed must NOT get distinct copy: depending on the
    // GoTrue version it can surface before the password check, which
    // would leak whether an address is registered but unconfirmed.
    expect(describeAuthFailure(400, 'email_not_confirmed')).toBe(generic)
    expect(describeAuthFailure(403, 'email_not_confirmed')).toBe(
      'Something went wrong. Please try again.',
    )
  })

  it('tells the user when the sign-in service itself is down', () => {
    expect(describeAuthFailure(500, undefined)).toMatch(/unavailable/)
    expect(describeAuthFailure(503, 'internal_error')).toMatch(/unavailable/)
  })

  it('falls back to a generic sentence for anything unrecognised', () => {
    expect(describeAuthFailure(404, undefined)).toBe('Something went wrong. Please try again.')
    expect(describeAuthFailure(undefined, undefined)).toBe('Something went wrong. Please try again.')
  })
})

describe('collectFieldErrors', () => {
  it('groups issues by their field', () => {
    expect(
      collectFieldErrors([
        { path: ['email'], message: 'Enter your email address.' },
        { path: ['password'], message: 'Enter your password.' },
      ]),
    ).toEqual({ email: ['Enter your email address.'], password: ['Enter your password.'] })
  })

  it('accumulates every issue raised against one field', () => {
    expect(
      collectFieldErrors([
        { path: ['email'], message: 'first' },
        { path: ['email'], message: 'second' },
      ]),
    ).toEqual({ email: ['first', 'second'] })
  })

  it('files issues without a field path under form', () => {
    expect(collectFieldErrors([{ path: [], message: 'form-level' }])).toEqual({
      form: ['form-level'],
    })
  })
})
