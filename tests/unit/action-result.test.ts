import { describe, expect, it } from 'vitest'
import { fail, ok, type ActionResult } from '../../src/lib/action-result'

describe('action result', () => {
  it('ok wraps data', () => {
    const result: ActionResult<{ n: number }> = ok({ n: 1 })
    expect(result.ok).toBe(true)
    if (result.ok) {
      expect(result.data).toEqual({ n: 1 })
    }
  })

  it('fail wraps field errors and an optional form error', () => {
    const result = fail({ slug: ['required'] }, 'Could not save')
    expect(result.ok).toBe(false)
    if (!result.ok) {
      expect(result.fieldErrors).toEqual({ slug: ['required'] })
      expect(result.formError).toBe('Could not save')
    }
  })
})
