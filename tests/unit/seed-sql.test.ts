import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { buildSeedSql, SEED_MIGRATION_PATH } from '../../src/server/content/seed-sql'

describe('initial-content migration', () => {
  it('is up to date with seed-data.ts', () => {
    // If this fails, run `npm run db:seed-sql`. Note that an already-applied
    // migration is not re-run by Supabase: change live content in the CMS.
    const committed = readFileSync(SEED_MIGRATION_PATH, 'utf8').replace(/\r\n/g, '\n')
    expect(committed).toBe(buildSeedSql())
  })

  it('escapes single quotes and never overwrites existing rows', () => {
    const sql = buildSeedSql()
    expect(sql).toContain(`'Let''s Make It Happen'`)
    expect(sql).toContain(`'Feb ''26'`)
    const inserts = sql.match(/^insert into /gm) ?? []
    const guards = sql.match(/^on conflict \(id\) do nothing;$/gm) ?? []
    expect(inserts.length).toBe(6)
    expect(guards.length).toBe(inserts.length)
  })
})
