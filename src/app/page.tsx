import HomePage from '@/components/HomePage'

/**
 * The home page renders the hardcoded client page
 * directly — the works/about/services content lives in
 * the client chunk (the seed data only fed the static
 * export's server render), so no DB fetch happens
 * here.
 */
export default function Page() {
  return <HomePage />
}
