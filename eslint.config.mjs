import next from 'eslint-config-next'

/**
 * ESLint flat config.
 *
 * NOTE (dependency warning cleanup, 2026-10-10):
 * ESLint runs on the supported 10.x line. The Task 1 note claimed
 * the 16.3.8-era eslint-config-next crashed under ESLint 10 (its
 * bundled babel eslint-scope lacked addGlobals(); eslint-plugin-react
 * used the removed context.getFilename()). That no longer applies:
 * eslint-config-next@16.4.0 lints clean under eslint@10.12.0
 * (npm run lint verified, exit 0), so the earlier pin to the now-EOL
 * 9.x was lifted.
 * eslint-plugin-react@7.37.5, eslint-plugin-import@2.32.0 and
 * eslint-plugin-jsx-a11y@6.10.2 (all latest published, pinned inside
 * eslint-config-next) still declare peers capped at eslint ^9, so
 * .npmrc sets legacy-peer-deps=true to install them without ERESOLVE
 * overrides. They run fine under 10 per the same verification.
 */
const config = [
  {
    ignores: ['.next/', 'test-results/', 'playwright-report/'],
  },
  ...next,
  {
    // Global constraint: no bare catch {} anywhere — every
    // catch must bind an error, log it, and return or
    // rethrow.
    rules: {
      'no-empty': ['error', { allowEmptyCatch: false }],
    },
  },
  {
    // Global constraint: no dangerouslySetInnerHTML anywhere
    // in the app (content is data-driven and escaped).
    // eslint-plugin-react ships inside eslint-config-next's
    // dependency tree, so react/no-danger is resolvable here.
    rules: {
      'react/no-danger': 'error',
    },
  },
]

export default config
