import type { Metadata } from 'next'
import Link from 'next/link'
import { AddressFingerprint } from '@/components/fingerprint'

export const metadata: Metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <div className="lost">
      <div>
        <h1 className="page-title">Page not found</h1>
        <p>There is nothing at this address.</p>
        <p>
          <Link className="btn" href="/">
            Back to the dashboard
          </Link>
          <Link className="text-link" href="/projects">
            See the projects
          </Link>
        </p>
      </div>
      <AddressFingerprint />
    </div>
  )
}
