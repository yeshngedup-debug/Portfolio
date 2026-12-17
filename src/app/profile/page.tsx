import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import { Brush, Database, Lightbulb, Server } from 'lucide-react'
import MapCard from '@/components/map-card'
import PersonaCard from '@/components/persona-card'
import RecentWork from '@/components/recent-work'
import { person, traits } from '@/content'

export const metadata: Metadata = { title: 'Profile', description: person.description }

const ICONS = { server: Server, database: Database, brush: Brush, lightbulb: Lightbulb }

export default function ProfilePage() {
  return (
    <>
      <div className="page-head">
        <h1 className="page-title">My Profile</h1>
      </div>
      <div className="traits">
        {traits.map((trait, i) => {
          const Icon = ICONS[trait.icon]
          return (
            <article key={trait.title} className="trait rise" style={{ '--i': i } as CSSProperties}>
              <span className="trait-icon">
                <Icon aria-hidden="true" strokeWidth={1.6} />
              </span>
              <p>{trait.text}</p>
              <ul className="tags">
                {trait.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <h2>{trait.title}</h2>
            </article>
          )
        })}
      </div>
      <div className="profile-row">
        <PersonaCard />
        <MapCard />
        <RecentWork />
      </div>
    </>
  )
}
