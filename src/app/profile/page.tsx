import type { Metadata } from 'next'
import Link from 'next/link'
import CodeText from '@/components/code-text'
import Fingerprint from '@/components/fingerprint'
import IdBadge from '@/components/id-badge'
import PlaceMap from '@/components/place-map'
import StartCard from '@/components/start-card'
import { person, traits, values } from '@/content'

export const metadata: Metadata = { title: 'Profile', description: person.description }

export default function ProfilePage() {
  return (
    <>
      <div className="me">
        <IdBadge />
        <div className="me-words">
          <header>
            <h1>{person.name}</h1>
            <p>{person.role}, in Bhutan.</p>
            <p>{person.quote}</p>
            <Link className="text-link" href="/projects">
              See my projects
            </Link>
          </header>
          {traits.map(({ title, text }) => (
            <section key={title}>
              <h2>
                <CodeText>{title}</CodeText>
              </h2>
              <p>{text}</p>
            </section>
          ))}
          {/* the badge shows its back beside this one */}
          <section data-badge="back">
            <h2>
              <CodeText>What I care about</CodeText>
            </h2>
            <ul>
              {values.map((value) => (
                <li key={value}>{value}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>
      <Fingerprint start={person.name} />
      <PlaceMap />
      <StartCard />
    </>
  )
}
