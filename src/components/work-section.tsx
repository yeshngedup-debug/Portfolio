import Link from 'next/link'
import { projects } from '@/content'
import CodeText from './code-text'
import SitePreview from './site-preview'

/** The first project with screens, large, and the others beside it. */
export default function WorkSection() {
  const shown = projects.find((project) => project.walk)
  const others = projects.filter((project) => project !== shown)
  return (
    <section className="work" aria-labelledby="work">
      <h2 id="work">
        <CodeText>Work</CodeText>
      </h2>
      {shown?.walk && (
        <article className="work-main">
          <Link className="work-picture" href="/projects" tabIndex={-1} aria-hidden="true">
            <SitePreview walk={shown.walk} sizes="(max-width: 960px) 100vw, 900px" priority />
          </Link>
          <h3>{shown.name}</h3>
          <p>{shown.summary}</p>
          <p className="work-links">
            {shown.href && <a href={shown.href}>Visit site</a>}
            {shown.code && <a href={shown.code}>See the code</a>}
          </p>
        </article>
      )}
      <div className="work-others">
        {others.map((project) => (
          <article key={project.slug}>
            {project.walk && (
              <Link className="work-picture" href="/projects" tabIndex={-1} aria-hidden="true">
                <SitePreview walk={project.walk} sizes="(max-width: 760px) 100vw, 440px" />
              </Link>
            )}
            <h3>{project.name}</h3>
            <p>{project.summary}</p>
          </article>
        ))}
        <Link className="text-link" href="/projects">
          All projects
        </Link>
      </div>
    </section>
  )
}
