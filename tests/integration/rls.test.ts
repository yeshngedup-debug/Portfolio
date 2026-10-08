import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { PGlite, type Transaction } from '@electric-sql/pglite'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

/**
 * Runs the real `supabase/migrations` against real Postgres (PGlite) and
 * checks the access rules as each Supabase role would hit them.
 *
 * Supabase's `auth` schema and API roles do not exist in plain Postgres, so a
 * minimal stand-in is created first: the `anon` / `authenticated` roles,
 * `auth.users`, and an `auth.uid()` that reads the JWT `sub` claim from the
 * same setting Supabase's own implementation reads.
 */
const MIGRATIONS = join(process.cwd(), 'supabase/migrations')

const ADMIN = '00000000-0000-4000-8000-000000000001'
const STRANGER = '00000000-0000-4000-8000-000000000002'

let pg: PGlite

const SUPABASE_STAND_IN = `
  create role anon nologin;
  create role authenticated nologin;
  grant usage on schema public to anon, authenticated;
  create schema auth;
  grant usage on schema auth to anon, authenticated;
  create table auth.users (id uuid primary key);
  create function auth.uid() returns uuid language sql stable as $$
    select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid
  $$;
`

type Role = { role: 'anon' } | { role: 'authenticated'; userId: string }

const visitor: Role = { role: 'anon' }
const stranger: Role = { role: 'authenticated', userId: STRANGER }
const admin: Role = { role: 'authenticated', userId: ADMIN }

/**
 * Runs `fn` as `who`, inside a transaction that is always rolled back, so
 * every check starts from the same migrated state.
 */
async function as<T>(who: Role, fn: (tx: Transaction) => Promise<T>): Promise<T> {
  let result: T | undefined
  let failure: unknown
  await pg
    .transaction(async (tx) => {
      await tx.exec(`set local role ${who.role}`)
      const sub = who.role === 'authenticated' ? who.userId : ''
      await tx.query(`select set_config('request.jwt.claim.sub', $1, true)`, [sub])
      try {
        result = await fn(tx)
      } catch (error) {
        failure = error
      }
      await tx.rollback()
    })
    .catch((error: unknown) => {
      // `rollback()` makes `transaction` reject; that is the intended exit.
      if (!(error instanceof Error && /rollback/i.test(error.message))) throw error
    })
  if (failure) throw failure
  return result as T
}

async function count(tx: Transaction, table: string): Promise<number> {
  const { rows } = await tx.query<{ n: number }>(`select count(*)::int as n from public.${table}`)
  return rows[0]?.n ?? -1
}

beforeAll(async () => {
  pg = new PGlite()
  await pg.exec(SUPABASE_STAND_IN)
  const files = readdirSync(MIGRATIONS)
    .filter((f) => f.endsWith('.sql'))
    .sort()
  for (const file of files) await pg.exec(readFileSync(join(MIGRATIONS, file), 'utf8'))

  await pg.exec(`
    insert into auth.users (id) values ('${ADMIN}'), ('${STRANGER}');
    insert into public.admins (user_id, role) values ('${ADMIN}', 'owner');
    -- One draft project and one hidden service/link, so visibility is observable.
    insert into public.projects (id, slug, title, category, year, tag, summary, sort_order, published_at)
      values ('draft', 'draft', 'Draft', 'Web Platform', 2026, 'Development', 'Draft', 99, null);
    update public.services set visible = false where id = '2d-asset-creation';
    update public.social_links set visible = false where id = 'social-github';
    insert into public.contact_messages (name, email, message) values ('A', 'a@example.com', 'Hi');
  `)
}, 60_000)

afterAll(async () => {
  await pg.close()
})

describe('migrations', () => {
  it('seed the live site content', async () => {
    const n = await as(admin, async (tx) => ({
      settings: await count(tx, 'site_settings'),
      projects: await count(tx, 'projects'),
      skillGroups: await count(tx, 'skill_groups'),
      skills: await count(tx, 'skills'),
    }))
    // 5 seeded projects + the draft added above.
    expect(n).toEqual({ settings: 1, projects: 6, skillGroups: 3, skills: 14 })
  })

  it('enable RLS on every public table', async () => {
    const { rows } = await pg.query<{ relname: string; relrowsecurity: boolean }>(`
      select c.relname, c.relrowsecurity from pg_class c
      join pg_namespace n on n.oid = c.relnamespace
      where n.nspname = 'public' and c.relkind = 'r' order by c.relname`)
    expect(rows.length).toBe(9)
    for (const row of rows) expect(row.relrowsecurity, row.relname).toBe(true)
  })

  it('keep is_admin() out of the API-exposed public schema', async () => {
    const { rows } = await pg.query<{ schema: string }>(`
      select n.nspname as schema from pg_proc p
      join pg_namespace n on n.oid = p.pronamespace where p.proname = 'is_admin'`)
    expect(rows).toEqual([{ schema: 'private' }])
  })

  it('maintain updated_at on update', async () => {
    const changed = await as(admin, async (tx) => {
      await tx.exec(`update public.skills set updated_at = '2000-01-01' where id = 'lang-sql'`)
      const { rows } = await tx.query<{ year: number }>(
        `select extract(year from updated_at)::int as year from public.skills where id = 'lang-sql'`,
      )
      return rows[0]?.year
    })
    expect(changed).not.toBe(2000)
  })
})

describe('visitors (anon)', () => {
  it('see only published projects', async () => {
    const slugs = await as(visitor, async (tx) => {
      const { rows } = await tx.query<{ slug: string }>(`select slug from public.projects`)
      return rows.map((r) => r.slug)
    })
    expect(slugs).toHaveLength(5)
    expect(slugs).not.toContain('draft')
  })

  it('see only visible services and social links', async () => {
    const n = await as(visitor, async (tx) => ({
      services: await count(tx, 'services'),
      socials: await count(tx, 'social_links'),
    }))
    expect(n).toEqual({ services: 2, socials: 2 })
  })

  it('read settings and skills', async () => {
    const n = await as(visitor, async (tx) => ({
      settings: await count(tx, 'site_settings'),
      skills: await count(tx, 'skills'),
    }))
    expect(n).toEqual({ settings: 1, skills: 14 })
  })

  it('cannot see contact messages or the admin list', async () => {
    await expect(as(visitor, (tx) => count(tx, 'contact_messages'))).rejects.toThrow(/permission denied/)
    await expect(as(visitor, (tx) => count(tx, 'admins'))).rejects.toThrow(/permission denied/)
  })

  it('cannot write content', async () => {
    await expect(
      as(visitor, (tx) => tx.exec(`update public.site_settings set hero_name = 'pwned'`)),
    ).rejects.toThrow(/permission denied/)
    await expect(
      as(visitor, (tx) =>
        tx.exec(`insert into public.skill_groups (title, sort_order) values ('x', 9)`),
      ),
    ).rejects.toThrow(/permission denied/)
  })

  it('can submit contact messages, but only with status new', async () => {
    await expect(
      as(visitor, (tx) =>
        tx.exec(`insert into public.contact_messages (name, email, message) values ('x','x@x.x','x')`),
      ),
    ).resolves.toBeDefined()
    await expect(
      as(visitor, (tx) =>
        tx.exec(`insert into public.contact_messages (name, email, message, status) values ('x','x@x.x','x','read')`),
      ),
    ).rejects.toThrow()
  })
})

describe('signed-in non-admins', () => {
  it('get no more than visitors: no drafts, no hidden rows', async () => {
    const n = await as(stranger, async (tx) => ({
      projects: await count(tx, 'projects'),
      services: await count(tx, 'services'),
      contact: await count(tx, 'contact_messages'),
    }))
    expect(n).toEqual({ projects: 5, services: 2, contact: 0 })
  })

  it('cannot change content: updates match no rows, inserts are refused', async () => {
    const updated = await as(stranger, async (tx) => {
      const result = await tx.query(`update public.site_settings set hero_name = 'pwned'`)
      return result.affectedRows
    })
    expect(updated).toBe(0)

    await expect(
      as(stranger, (tx) =>
        tx.exec(`insert into public.skill_groups (title, sort_order) values ('x', 9)`),
      ),
    ).rejects.toThrow(/row-level security/)
  })

  it('cannot make themselves an admin', async () => {
    await expect(
      as(stranger, (tx) =>
        tx.exec(`insert into public.admins (user_id, role) values ('${STRANGER}', 'owner')`),
      ),
    ).rejects.toThrow(/permission denied/)
  })
})

describe('admins', () => {
  it('see drafts, hidden rows and the inbox', async () => {
    const n = await as(admin, async (tx) => ({
      projects: await count(tx, 'projects'),
      services: await count(tx, 'services'),
      socials: await count(tx, 'social_links'),
      contact: await count(tx, 'contact_messages'),
    }))
    expect(n).toEqual({ projects: 6, services: 3, socials: 3, contact: 1 })
  })

  it('can edit, create and delete content', async () => {
    const result = await as(admin, async (tx) => {
      const updated = await tx.query(`update public.site_settings set hero_name = 'NEW NAME'`)
      await tx.exec(`insert into public.skill_groups (title, sort_order) values ('Design', 4)`)
      const deleted = await tx.query(`delete from public.projects where id = 'draft'`)
      return { updated: updated.affectedRows, groups: await count(tx, 'skill_groups'), deleted: deleted.affectedRows }
    })
    expect(result).toEqual({ updated: 1, groups: 4, deleted: 1 })
  })

  it('see only their own admin entry', async () => {
    const rows = await as(admin, async (tx) => (await tx.query(`select user_id from public.admins`)).rows)
    expect(rows).toEqual([{ user_id: ADMIN }])
  })
})
