import Link from 'next/link'
import { TOOL_AREAS, toolbox } from '@/content'
import CodeText from './code-text'
import JourneyChart from './journey-chart'

const tools = TOOL_AREAS.map((area) => [area, toolbox.filter((tool) => tool.area === area).map((tool) => tool.name)] as const)

/** What I have done, and what I work with. */
export default function Background() {
  return (
    <section className="background" aria-labelledby="background">
      <JourneyChart>
        <h2 id="background">
          <CodeText>Background</CodeText>
        </h2>
      </JourneyChart>
      <div className="background-tools">
        <dl>
          {tools.map(([area, names]) => (
            <div key={area}>
              <dt>{area}</dt>
              <dd>{names.join(', ')}</dd>
            </div>
          ))}
        </dl>
        <Link className="text-link" href="/profile">
          More about me
        </Link>
      </div>
    </section>
  )
}
