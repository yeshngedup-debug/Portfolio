import { defineConfig } from 'drizzle-kit'

/**
 * Migrations live in `src/server/db/migrations`, colocated with the schema
 * they describe. Spec §3 says `drizzle/`; the plan overrides it so that the
 * schema, its migrations and the client that applies them sit in one
 * `src/server/db` unit and move together.
 *
 * `dialect: 'turso'` is chosen because it is the one dialect that also accepts
 * a local `file:` URL, so local dev and Turso share a single code path with no
 * environment branch. That makes it load-bearing that both `db:generate` and
 * `db:migrate` are proven against `file:./dev.db` — a dialect that only worked
 * against a real Turso URL would leave `npm run setup` broken off-production.
 */
export default defineConfig({
  dialect: 'turso',
  schema: './src/server/db/schema.ts',
  out: './src/server/db/migrations',
  dbCredentials: {
    url: process.env.DATABASE_URL ?? 'file:./dev.db',
  },
})