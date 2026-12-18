import type { Metadata } from 'next'
import Collaborations from '@/components/collaborations'
import { collaborations } from '@/content'

export const metadata: Metadata = {
  title: 'Collaborations',
  description: 'The groups Yeshey Ngedup has joined, the people in them, and the events they took part in.',
}

export default function CollaborationsPage() {
  return (
    <>
      <div className="page-head">
        <h1 className="page-title">Collaborations</h1>
      </div>
      <Collaborations items={collaborations} />
    </>
  )
}
