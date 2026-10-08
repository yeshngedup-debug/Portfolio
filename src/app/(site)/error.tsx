'use client'

/**
 * Error boundary for the public site. A runtime error in any (site)
 * component renders this instead of Next.js's default gray page.
 */
export default function SiteError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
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
          fontSize: 'clamp(3rem, 8vw, 5rem)',
          fontWeight: 400,
          lineHeight: 0.95,
          margin: 0,
          textTransform: 'uppercase',
        }}
      >
        Something broke
      </h1>
      <p style={{ color: '#c1bbae', maxWidth: '36ch', lineHeight: 1.6, margin: 0 }}>
        An unexpected error occurred. Your data is safe — try again, or come
        back in a few minutes.
      </p>
      <button
        onClick={reset}
        style={{
          padding: '0.8rem 2rem',
          border: '1px solid #f7f6f3',
          borderRadius: '9999px',
          background: '#f7f6f3',
          color: '#232322',
          fontWeight: 600,
          fontSize: '0.85rem',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          cursor: 'pointer',
        }}
      >
        Try again
      </button>
      {error.digest ? (
        <p style={{ fontSize: '0.75rem', color: '#6f6c64', margin: 0 }}>
          Error ref: {error.digest}
        </p>
      ) : null}
    </main>
  )
}
