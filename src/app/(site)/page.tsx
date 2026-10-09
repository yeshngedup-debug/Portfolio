import HomePage from '@/components/HomePage'

/**
 * The home page renders the hardcoded client page
 * directly — the works/about/services content lives in
 * the client chunk (the seed data only fed the static
 * export's server render), so no DB fetch happens
 * here.
 */
/**
 * Public homepage — Experience / Persuade mode (DESIGN.md). Brand-first: dark canvas (surface #161614), silver accent, Bebas Neue display for titles. Motion: one authored entrance only; no loops. No decorative cards, no purple/glow, no 3-col grid.
 */
export default function Page() {
  return <HomePage />
}
