/**
 * Waits for the next Vercel deployment of this commit to go live and
 * reports whether it actually serves the app.
 *
 * The bug this checks for is silent: Vercel's "Other" Framework Preset
 * skips the build entirely (a ~2s deploy) and serves public/ as a plain
 * static folder, so every route 404s with Vercel's own platform 404
 * while favicon.ico and robots.txt still return 200. A healthy Next.js
 * deploy takes far longer and serves real HTML for / and /login.
 *
 *   node scripts/wait-for-live.mjs [sha] [timeoutSeconds]
 */
const sha = process.argv[2]
const timeoutSeconds = Number(process.argv[3] ?? 420)
const PROD = 'https://y3n0portfolio.vercel.app'

const started = Date.now()
const elapsed = () => Math.round((Date.now() - started) / 1000)

// Is a new GitHub deployment registered for this commit yet?
async function findDeployment() {
  if (!sha) return null
  const url = `https://api.github.com/repos/yeshngedup-debug/Portfolio/deployments?sha=${sha}`
  try {
    const res = await fetch(url, { headers: { accept: 'application/vnd.github+json' } })
    if (!res.ok) return null
    const list = await res.json()
    return list[0] ?? null
  } catch {
    return null
  }
}

/** True when the response is our app rather than Vercel's platform 404. */
async function probe(path) {
  const res = await fetch(PROD + path, {
    cache: 'no-store',
    headers: { accept: 'text/html,application/xhtml+xml,*/*;q=0.8' },
  })
  const body = await res.text()
  const isPlatform404 =
    res.status === 404 && body.includes("This page doesn") && body.includes('NOT_FOUND')
  const isApp = res.status === 200 && body.includes('self.__next_f.push')
  return { path, status: res.status, isPlatform404, isApp, bytes: body.length }
}

const root = await probe('/')
const login = await probe('/login')
console.log(`[${elapsed()}s] / -> ${root.status} app=${root.isApp} platform404=${root.isPlatform404}`)
console.log(`[${elapsed()}s] /login -> ${login.status} app=${login.isApp} platform404=${login.isPlatform404}`)

if (root.isApp && login.status === 200) {
  console.log('LIVE: both routes serve the app')
  process.exit(0)
}

let sawDeployment = !sha
while (Date.now() - started < timeoutSeconds * 1000) {
  await new Promise((r) => setTimeout(r, 15_000))

  if (!sawDeployment) {
    const dep = await findDeployment()
    if (dep) {
      sawDeployment = true
      console.log(`[${elapsed()}s] deployment ${dep.id} registered (${dep.created_at})`)
    }
  }

  const r = await probe('/')
  const l = await probe('/login')
  console.log(
    `[${elapsed()}s] / -> ${r.status} app=${r.isApp} platform404=${r.isPlatform404} | /login -> ${l.status} app=${l.isApp}`,
  )

  if (r.isApp) {
    console.log(`LIVE after ${elapsed()}s — / serves the app, /login ${l.status}`)
    process.exit(l.status === 200 ? 0 : 2)
  }
}

console.log(`TIMEOUT after ${timeoutSeconds}s: still not serving the app`)
process.exit(1)
