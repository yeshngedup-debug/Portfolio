import { person } from '@/content'
import Logo from './logo'

/** The lion stamp on the letter. Once the message is sent it carries today's postmark. */
export default function Stamp({ sentOn }: { sentOn?: Date }) {
  return (
    <div className="stamp" data-sent={Boolean(sentOn)} aria-hidden="true">
      <div className="stamp-paper">
        <Logo />
      </div>
      {sentOn && (
        <svg className="postmark" viewBox="0 0 150 80" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="40" cy="40" r="36" />
          <circle cx="40" cy="40" r="25" strokeWidth="1" />
          {[22, 34, 46, 58].map((y) => (
            <path key={y} d={`M78 ${y}q9-7 18 0t18 0t18 0t18 0`} />
          ))}
          <text x="40" y="44" textAnchor="middle" fill="currentColor" stroke="none">
            {sentOn.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', timeZone: person.timeZone })}
          </text>
        </svg>
      )}
    </div>
  )
}
