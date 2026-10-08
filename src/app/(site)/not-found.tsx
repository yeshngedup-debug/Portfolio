import Link from 'next/link'

/**
 * Branded 404 — replaces Next.js's default gray not-found page.
 * Matches the site's onyx/porcelain/silver design language.
 */
export default function NotFound() {
  return (
    <main
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100svh',
        gap: '1.5rem',
        padding: '2rem',
        backgroundColor: '#232322',
        color: '#f7f6f3',
        textAlign: 'center',
      }}
    >
      <h1
        style={{
          fontFamily: "'Bebas Neue', Impact, sans-serif",
          fontSize: 'clamp(4rem, 12vw, 8rem)',
          fontWeight: 400,
          lineHeight: 0.9,
          margin: 0,
          color: '#c1bbae',
        }}
      >
        404
      </h1>
      <p style={{ color: '#8f8b80', maxWidth: '32ch', lineHeight: 1.6, margin: 0 }}>
        This page does not exist — or it moved while you were looking.
      </p>
      <Link
        href="/"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          padding: '0.8rem 2rem',
          border: '1px solid #f7f6f3',
          borderRadius: '9999px',
          background: '#f7f6f3',
          color: '#232322',
          fontWeight: 600,
          fontSize: '0.85rem',
          textTransform: 'uppercase',
          textDecoration: 'none',
          letterSpacing: '0.05em',
        }}
      >
        Back to the site
      </Link>
    </main>
  )
}
