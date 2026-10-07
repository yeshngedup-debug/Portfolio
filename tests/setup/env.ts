/**
 * Runs before any test module is imported.
 *
 * Unit tests mock supabase-js, so these values only need to exist. They are
 * assigned with `=`, never `??=`: a developer's real project URL in the shell
 * must never reach a test, so no test can ever talk to the live project.
 */
process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://test-project.supabase.co'
process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_test'
