import { writeFileSync } from 'node:fs'
import { buildSeedSql, SEED_MIGRATION_PATH } from '../src/server/content/seed-sql'

/**
 * Regenerates the initial-content migration from `seed-data.ts`.
 * `tests/unit/seed-sql.test.ts` fails if the committed file is out of date.
 */
writeFileSync(SEED_MIGRATION_PATH, buildSeedSql())
console.log(`wrote ${SEED_MIGRATION_PATH}`)
