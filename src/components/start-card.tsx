import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { person } from '@/content'
import CodeText from './code-text'

/** The end of a page: the same step as the first, for whoever has read this far. */
export default function StartCard() {
  return (
    <section className="start" aria-labelledby="start">
      <h2 id="start">
        <CodeText>Want to work on something together?</CodeText>
      </h2>
      <div>
        <Link className="go" href="/contact">
          Start a project
          <ArrowUpRight aria-hidden="true" />
        </Link>
        <a className="text-link" href={`mailto:${person.email}`}>
          {person.email}
        </a>
      </div>
    </section>
  )
}
