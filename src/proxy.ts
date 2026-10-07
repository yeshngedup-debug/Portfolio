import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'
import { supabaseEnv } from './lib/supabase/env'

/**
 * Refreshes the Supabase session cookie before admin pages render.
 *
 * Server Components cannot write cookies, so an expiring access token has to
 * be refreshed here and written onto both the forwarded request (so this
 * render sees it) and the response (so the browser keeps it).
 *
 * This is session upkeep, not authorization. Every admin page and action must
 * still check the user itself, and RLS is the final word on every query.
 */
export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request })
  const { url, publishableKey } = supabaseEnv()

  const supabase = createServerClient(url, publishableKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll()
      },
      setAll(cookiesToSet, headers) {
        for (const { name, value } of cookiesToSet) request.cookies.set(name, value)
        response = NextResponse.next({ request })
        for (const { name, value, options } of cookiesToSet) {
          response.cookies.set(name, value, options)
        }
        // Cache-Control etc. so a CDN never caches a response carrying auth cookies.
        for (const [key, value] of Object.entries(headers)) response.headers.set(key, value)
      },
    },
  })

  // Must run before anything else reads the session: it is what triggers the
  // refresh. getClaims() validates the JWT rather than trusting the cookie.
  await supabase.auth.getClaims()

  return response
}

export const config = {
  // Only the admin surface uses sessions; the public site stays untouched.
  matcher: ['/admin/:path*', '/login'],
}
