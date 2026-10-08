'use client'

/**
 * Error boundary for the login surface. Keeps the onyx brand so a
 * sign-in failure never looks like a different product.
 */
export default function LoginError({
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
          margin: 0,
          textTransform: 'uppercase',
        }}
      >
        Sign-in problem
      </h1>
      <p style={{ color: '#c1bbae', maxWidth: '36ch', lineHeight: 1.6, margin: 0 }}>
        Something went wrong loading the sign-in page. Try again — if it
        persists, check back in a few minutes.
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
          cursor: 'pointer',
        }}
      >
        Retry
      </button>
      {error.digest ? (
        <p style={{ fontSize: '0.75rem', color: '#6f6c64', margin: 0 }}>
          Error ref: {error.digest}
        </p>
      ) : null}
    </main>
  )
}
