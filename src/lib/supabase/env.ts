/**
 * The two public Supabase values, validated once.
 *
 * Read with literal `process.env.NEXT_PUBLIC_*` expressions on purpose: Next
 * only inlines public env vars into browser bundles when the access is
 * spelled out literally, so a dynamic `process.env[name]` would be undefined
 * in the browser.
 *
 * Both values are public by design — Row Level Security, not secrecy of the
 * key, is what protects the data.
 */
export function supabaseEnv(): { url: string; publishableKey: string } {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

  if (!url || !publishableKey) {
    throw new Error(
      'Supabase is not configured: set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ' +
        'in .env.local, or in the project environment variables of whatever platform is serving the build. ' +
        'These are read on the server, so a missing value 500s every route the proxy touches.',
    )
  }
  return { url, publishableKey }
}
