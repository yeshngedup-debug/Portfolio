'use client'

/**
 * Error boundary for the admin CMS. A runtime error in any admin
 * section renders this instead of crashing the whole shell.
 */
export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div style={{ padding: '3rem', maxWidth: '40rem' }}>
      <h1
        style={{
          fontFamily: "'Bebas Neue', Impact, sans-serif",
          fontSize: 'clamp(2.5rem, 5vw, 4rem)',
          fontWeight: 400,
          lineHeight: 0.95,
          margin: '0 0 1.5rem',
          color: '#f7f6f3',
          textTransform: 'uppercase',
        }}
      >
        Something went wrong
      </h1>
      <p style={{ color: '#8f8b80', lineHeight: 1.6, margin: '0 0 1.5rem' }}>
        The admin panel hit an unexpected error. Your content is safe — try
        again, or reload the page if the problem persists.
      </p>
      <button
        onClick={reset}
        style={{
          padding: '0.8rem 1.6rem',
          border: '1px solid #f7f6f3',
          borderRadius: '9999px',
          background: '#f7f6f3',
          color: '#232322',
          fontWeight: 600,
          fontSize: '0.8rem',
          textTransform: 'uppercase',
          cursor: 'pointer',
        }}
      >
        Try again
      </button>
      {error.digest ? (
        <p style={{ fontSize: '0.75rem', color: '#6f6c64', marginTop: '1.5rem' }}>
          Error ref: {error.digest}
        </p>
      ) : null}
    </div>
  )
}
