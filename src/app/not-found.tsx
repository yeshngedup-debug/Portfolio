import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="lost">
      <h1 className="page-title">Page not found</h1>
      <p>There is nothing at this address.</p>
      <Link className="btn" href="/">
        Back to the dashboard
      </Link>
    </div>
  )
}
