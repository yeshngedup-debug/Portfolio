import type { NextConfig } from 'next'

/**
 * Security headers applied to every response, including the
 * string-injected home route. The legacy template ships 26
 * inline <script> blocks (RSC flight payload + JSON-LD), so
 * script-src keeps 'unsafe-inline'; the segment-aware escaping
 * in src/app/route.ts is what closes the XSS surface — the CSP
 * is defence in depth, not the primary control.
 */
const securityHeaders: Array<{ key: string; value: string }> = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  {
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://va.vercel-scripts.com",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data:",
      "font-src 'self'",
      "connect-src 'self' https://*.vercel-analytics.com https://va.vercel-scripts.com",
      "frame-src 'none'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
    ].join('; '),
  },
]

if (process.env.NODE_ENV === 'production') {
  securityHeaders.push({
    key: 'Strict-Transport-Security',
    value: 'max-age=31536000; includeSubDomains',
  })
}

const nextConfig: NextConfig = {
  cacheComponents: false,
  /**
   * Next 16 blocks dev resources (HMR, entry chunks) from any origin that is
   * not listed here, which leaves React unable to hydrate: the page serves
   * fine but every client-revealed element stays at opacity 0. Reach the dev
   * server by any of these hosts; a new one shows up as an explicit warning
   * naming the origin to add. Production ignores this entirely.
   */
  allowedDevOrigins: ['localhost', '10.2.0.2', '192.168.56.1'],
  async headers() {
    return [{ source: '/(.*)', headers: securityHeaders }]
  },
}

export default nextConfig
