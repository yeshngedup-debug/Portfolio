import { areas } from '@/content'

const RADIUS = 74
const MOST = Math.max(...areas.map(({ count }) => count))
const COLORS = ['#f2b84b', '#ef7fb4', '#46d6b0', '#8f9bf5', '#ef6f53']

// rounded, so the server and the browser print identical numbers
const point = (i: number, distance: number) => {
  const angle = (i / areas.length) * Math.PI * 2 - Math.PI / 2
  return [Number((Math.cos(angle) * distance).toFixed(2)), Number((Math.sin(angle) * distance).toFixed(2))] as const
}

const SUMMARY = areas.map(({ label, count }) => `${label} ${count}`).join(', ')

/** How many tools and skills sit in each area. Counted from the content, never scored by hand. */
export default function AreaChart() {
  const corners = areas.map(({ count }, i) => point(i, (count / MOST) * RADIUS))
  return (
    <figure className="areas">
      <svg viewBox="-150 -112 300 206" role="img" aria-label={`Tools and skills by area: ${SUMMARY}`}>
        {Array.from({ length: MOST }, (_, i) => (
          <circle key={i} r={((i + 1) / MOST) * RADIUS} fill="none" stroke="#3a3a3a" />
        ))}
        <polygon points={corners.join(' ')} fill="rgb(242 184 75 / .2)" stroke="#f2b84b" strokeWidth="1.5" strokeLinejoin="round" />
        {areas.map(({ label, count }, i) => {
          const [x, y] = corners[i]!
          const [labelX, labelY] = point(i, RADIUS + 14)
          const anchor = Math.abs(labelX) < 5 ? 'middle' : labelX > 0 ? 'start' : 'end'
          const raise = i === 0 ? 12 : 0 // the top label sits above the chart, not on it
          return (
            <g key={label}>
              <line x2={x} y2={y} stroke={COLORS[i]} strokeOpacity=".6" />
              <circle cx={x} cy={y} r="3.5" fill={COLORS[i]} />
              <text x={labelX} y={labelY - raise} textAnchor={anchor} fill="#e2e2e2" fontSize="12">
                {label}
              </text>
              <text x={labelX} y={labelY - raise + 14} textAnchor={anchor} fill="#a3a3a3" fontSize="12">
                {count}
              </text>
            </g>
          )
        })}
      </svg>
      <figcaption>Tools and skills by area</figcaption>
    </figure>
  )
}
