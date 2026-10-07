import type { PostgrestError } from '@supabase/supabase-js'

/**
 * Unwraps a supabase-js result, turning `{ error }` into a thrown Error.
 *
 * supabase-js never throws on a failed query — it resolves `{ data: null,
 * error }`. Reading `data` without checking would turn an outage or an RLS
 * denial into an empty section on the live site, with no signal anywhere.
 * The message names the read and Postgres's code; it carries no row data.
 */
export function unwrap<T>(
  result: { data: T | null; error: PostgrestError | null },
  context: string,
): T {
  if (result.error) {
    throw new Error(`${context} failed: ${result.error.message} (${result.error.code})`)
  }
  if (result.data === null) {
    throw new Error(`${context} failed: no data returned`)
  }
  return result.data
}
