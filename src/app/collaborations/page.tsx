import type { Metadata } from 'next'
import Collaborations from '@/components/collaborations'
import StartCard from '@/components/start-card'
import { collaborations } from '@/content'

export const metadata: Metadata = {
  title: 'Collaborations',
  description: 'The groups Yeshey Ngedup has joined, the people in them, and the events they took part in.',
}

const teams = new Set(collaborations.map((item) => item.group ?? item.event)).size
const events = collaborations.filter((item) => item.group).length
const people = new Set(collaborations.flatMap((item) => item.people)).size

export default function CollaborationsPage() {
  return (
    <>
      <div className="page-head big-head">
        <h1 className="page-title">Collaborations</h1>
        <p className="page-note">
          {teams} teams, {events} events and {people} teammates so far.
        </p>
      </div>
      <Collaborations items={collaborations} />
      <StartCard />
    </>
  )
}
