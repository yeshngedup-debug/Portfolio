import { randomUUID } from 'node:crypto'

/**
 * Builds a table-scoped id: `${prefix}_${uuid-without-dashes}`.
 * Every table's primary key is a `text` id from this helper —
 * there are no autoincrement integers anywhere in the schema.
 */
export function createId(prefix: string): string {
  return `${prefix}_${randomUUID().replace(/-/g, '')}`
}
