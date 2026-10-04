import next from 'eslint-config-next'

/**
 * ESLint flat config.
 *
 * NOTE (Task 1 deviation, documented in task-1-report.md):
 * The plan pins eslint@10.12.0, but that combination is
 * broken — eslint-config-next@16.3.8 (the last stable
 * release, whose stack predates ESLint 10) crashes on
 * every file under ESLint 10:
 *   - its parser (next/dist/compiled/babel/eslint-parser)
 *     bundles an eslint-scope without addGlobals(), which
 *     ESLint 10's SourceCode.finalize() calls
 *   - eslint-plugin-react@7.37.5 (latest published) calls
 *     context.getFilename(), an API ESLint 10 removed
 * No published eslint-config-next (including the 16.4
 * canaries) supports ESLint 10, so the linter is pinned to
 * the latest 9.x, the newest line the pinned config runs on.
 */
const config = [
  {
    // Build output and legacy static-export material are
    // reference sources of truth, not app code — never
    // lint them. reference/ holds the lost source's
    // compiled build output (moved out of public/ so
    // `next build` passes); its chunks are minified
    // third-party code with empty catch blocks.
    ignores: [
      'public/',
      'reference/',
      'server.js',
      '.next/',
      'dist/',
      'test-results/',
      'playwright-report/',
    ],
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
