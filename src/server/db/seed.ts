import type { createDb } from './client'
import {
  projects,
  services,
  siteSettings,
  skillGroups,
  skills,
  socialLinks,
} from './schema'

/**
 * Type of the drizzle handle `seed()` writes through.
 *
 * Imported with `import type` on purpose. `client.ts` calls `getDb()` at
 * module scope, so a *value* import would open a second libSQL client the
 * moment this module loads — during tests that means a live file handle on
 * `DATABASE_URL` that nothing closes, which is what leaves temp databases
 * locked on Windows. The handle is passed in instead: tests pass their own,
 * and `main()` imports the singleton lazily.
 */
type SeedDatabase = ReturnType<typeof createDb>

/**
 * The live build exposes no publish date for any card, so there is nothing to
 * transcribe. A single fixed sentinel keeps the seed byte-identical across
 * runs (which is what makes the idempotency test meaningful) without
 * asserting a per-project date the source does not support. The owner sets
 * real values in the CMS.
 */
const SEED_PUBLISHED_AT = new Date('2025-01-01T00:00:00.000Z')

/**
 * Every string below was read out of `public/index.html`, never from the plan
 * and never from memory. Six values in the plan were wrong and are corrected
 * here; `tests/integration/seed.test.ts` re-derives the copy from this file's
 * output and asserts each one against the page.
 *
 * Three structural notes that cost real time to establish, and that a future
 * edit should not have to rediscover:
 *
 *  - The hero role is ONE line. All 16 words are sibling `pr-2` spans inside
 *    a single `<div>`, with no `<br>` and no per-line wrapper.
 *  - `contactHeading` is "Have a project in mind?", the `h2#contact-heading`
 *    that `<section id="Contact" aria-labelledby="contact-heading">` points
 *    at. "Let's Make It Happen" is a different `<h2>`, with no id, sitting in
 *    the unnamed panel *before* `#Contact` — hence `closerHeading`.
 *  - The hero CTA's `>` is an inline SVG arrow, not a character, so the label
 *    is exactly "CONTACT".
 *
 * The page renders headings one character per `<span>` — including a `<span>`
 * holding a single space — so none of these strings appear verbatim in the
 * raw HTML. That is why the guard normalises before comparing.
 */
const SETTINGS = {
  id: 'main',
  siteTitle: 'Yeshey Ngedup - Backend & Database Developer',
  seoDescription:
    'Portfolio website of Yeshey Ngedup showcasing projects, skills, and contact information.',
  heroName: 'YESHEY NGEDUP',
  heroRoleLines: [
    'Computer Science student focused on backend architecture, database design, and 2D asset creation & animation.',
  ],
  heroBio:
    'I build reliable backends, design clean databases, and craft original 2D assets and animations. I work with businesses and startups to turn ideas into products that actually work and scale.',
  heroCtaLabel: 'CONTACT',
  availabilityLabel: 'Available for work',
  availabilityHref: "Feb '26",
  // The page carries no eyebrow markup at all (`eyebrow` occurs 0 times), no
  // contact subheading and no (c) string, so these stay null rather than
  // inventing copy the original does not have.
  servicesEyebrow: null,
  servicesHeading: 'What I Do /',
  worksEyebrow: null,
  worksHeading: 'SELECTED WORKS /',
  skillsEyebrow: null,
  skillsHeading: 'Skills',
  aboutEyebrow: null,
  aboutHeading: 'BACKEND DATABASE CREATOR/',
  aboutBlocks: [
    {
      type: 'paragraph' as const,
      text: "I'm a computer science student driven by a passion for building reliable backends, designing clean databases, and creating original 2D assets that bring products to life.",
    },
    {
      type: 'paragraph' as const,
      text: "I'm a computer science student passionate about backend architecture and database design.",
    },
    {
      type: 'paragraph' as const,
      text: 'I build reliable APIs, model data cleanly, and create original 2D assets and animations that make products feel polished.',
    },
    {
      type: 'paragraph' as const,
      text: 'Beyond coursework, I prototype ideas for Mebar Labs and compete in national hackathons.',
    },
    {
      type: 'paragraph' as const,
      text: 'I care about the details that matter — clean schemas, thoughtful transitions, and products that hold up in the real world.',
    },
  ],
  philosophyQuote: 'Build the thing, make it work, make it feel good.',
  contactEyebrow: null,
  contactHeading: 'Have a project in mind?',
  contactSubheading: null,
  closerHeading: "Let's Make It Happen",
  // og-image.webp is referenced three times in <meta> but does not exist in
  // public/assets, so there is nothing to point at.
  ogImageId: null,
  // The footer renders "Local time" then "Loading..." — the zone itself is
  // only in the built chunk: timezone:"Asia/Thimphu", shortName:"BTT".
  localTimeZone: 'Asia/Thimphu',
  footerNote: null,
}

const SERVICES = [
  {
    id: 'backend-development',
    indexLabel: '01',
    title: 'Backend Development',
    description:
      'I design and build reliable server-side systems, APIs, and services. I work with modern stacks to build backends that are scalable, maintainable, and ready for real-world users.',
    // Each entry is one rendered tag group, comma-separated exactly as the
    // page shows it. Flattening these into individual technologies would lose
    // the grouping the card actually renders.
    tags: ['Golang, JavaScript, Python', 'Node.js, Nest.js, Supabase', 'REST APIs, Docker, Git'],
    imageId: null,
    sortOrder: 1,
    visible: true,
  },
  {
    id: 'database-design',
    indexLabel: '02',
    title: 'Database Design',
    description:
      'I design clean, well-structured schemas and write optimized queries that scale. From relational to document stores, I keep data consistent, secure, and fast.',
    tags: ['PostgreSQL, MySQL, MongoDB', 'Supabase, Firebase, Prisma', 'ERD, Indexing, Data Modeling'],
    imageId: null,
    sortOrder: 2,
    visible: true,
  },
  {
    id: '2d-asset-creation',
    indexLabel: '03',
    title: '2D Asset Creation & Animation',
    description:
      'I create original 2D assets and bring them to life with clean animation. From sprites and illustrations to motion design, I craft visuals that are consistent, optimized, and production-ready.',
    tags: ['Sprite Design & Illustration', 'Animation & Motion Design', 'Optimized Asset Pipelines'],
    imageId: null,
    sortOrder: 3,
    visible: true,
  },
]

const PROJECTS = [
  {
    id: 'lhakgay',
    slug: 'lhakgay',
    title: 'LHAKGAY',
    // The small mono label above the title. It reads "Web Platform" on the
    // two shipped cards and "Coming Soon" on the three placeholders — it is
    // not the tag below, which is "Development" on all five.
    category: 'Web Platform',
    year: 2025,
    tag: 'Development',
    status: 'live' as const,
    summary: 'LHAKGAY web platform dashboard showing project management interface',
    body: '',
    coverImageId: null,
    galleryImageIds: [],
    stack: [],
    links: [],
    featured: false,
    sortOrder: 1,
    publishedAt: SEED_PUBLISHED_AT,
    seoTitle: null,
    seoDescription: null,
    ogImageId: null,
  },
  {
    id: 'rigpel',
    slug: 'rigpel',
    title: 'RIGPEL',
    category: 'Web Platform',
    year: 2025,
    tag: 'Development',
    status: 'live' as const,
    summary: 'RIGPEL web platform interface showing database management tools',
    body: '',
    coverImageId: null,
    galleryImageIds: [],
    stack: [],
    links: [],
    featured: false,
    sortOrder: 2,
    publishedAt: SEED_PUBLISHED_AT,
    seoTitle: null,
    seoDescription: null,
    ogImageId: null,
  },
  {
    id: 'project-03',
    slug: 'project-03',
    title: 'Project 03',
    category: 'Coming Soon',
    year: 2025,
    tag: 'Development',
    status: 'coming_soon' as const,
    summary: 'Project 03 - Coming Soon placeholder',
    body: '',
    coverImageId: null,
    galleryImageIds: [],
    stack: [],
    links: [],
    featured: false,
    sortOrder: 3,
    publishedAt: SEED_PUBLISHED_AT,
    seoTitle: null,
    seoDescription: null,
    ogImageId: null,
  },
  {
    id: 'project-04',
    slug: 'project-04',
    title: 'Project 04',
    category: 'Coming Soon',
    year: 2025,
    tag: 'Development',
    status: 'coming_soon' as const,
    summary: 'Project 04 - Coming Soon placeholder',
    body: '',
    coverImageId: null,
    galleryImageIds: [],
    stack: [],
    links: [],
    featured: false,
    sortOrder: 4,
    publishedAt: SEED_PUBLISHED_AT,
    seoTitle: null,
    seoDescription: null,
    ogImageId: null,
  },
  {
    id: 'project-05',
    slug: 'project-05',
    title: 'Project 05',
    category: 'Coming Soon',
    year: 2025,
    tag: 'Development',
    status: 'coming_soon' as const,
    summary: 'Project 05 - Coming Soon placeholder',
    body: '',
    coverImageId: null,
    galleryImageIds: [],
    stack: [],
    links: [],
    featured: false,
    sortOrder: 5,
    publishedAt: SEED_PUBLISHED_AT,
    seoTitle: null,
    seoDescription: null,
    ogImageId: null,
  },
]

/**
 * 14 skills in three groups. Group titles are `<h3>` on the page; the counts
 * are 5 / 4 / 5.
 *
 * No `services` seed row points at these, and none should: the service tag
 * groups are their own comma-separated strings.
 */
const SKILL_GROUPS = [
  { id: 'languages', title: 'Languages', sortOrder: 1 },
  { id: 'databases', title: 'Databases', sortOrder: 2 },
  { id: 'tools-other', title: 'Tools & Other', sortOrder: 3 },
]

const SKILLS = [
  { id: 'lang-golang', groupId: 'languages', name: 'Golang', sortOrder: 1 },
  { id: 'lang-javascript', groupId: 'languages', name: 'JavaScript', sortOrder: 2 },
  { id: 'lang-python', groupId: 'languages', name: 'Python', sortOrder: 3 },
  { id: 'lang-nodejs', groupId: 'languages', name: 'Node.js', sortOrder: 4 },
  { id: 'lang-sql', groupId: 'languages', name: 'SQL', sortOrder: 5 },
  { id: 'db-postgresql', groupId: 'databases', name: 'PostgreSQL', sortOrder: 1 },
  { id: 'db-mysql', groupId: 'databases', name: 'MySQL', sortOrder: 2 },
  { id: 'db-mongodb', groupId: 'databases', name: 'MongoDB', sortOrder: 3 },
  { id: 'db-firebase', groupId: 'databases', name: 'Firebase', sortOrder: 4 },
  { id: 'tool-nestjs', groupId: 'tools-other', name: 'Nest.js', sortOrder: 1 },
  { id: 'tool-supabase', groupId: 'tools-other', name: 'Supabase', sortOrder: 2 },
  { id: 'tool-docker', groupId: 'tools-other', name: 'Docker', sortOrder: 3 },
  { id: 'tool-git', groupId: 'tools-other', name: 'Git', sortOrder: 4 },
  { id: 'tool-cisco-packet-tracer', groupId: 'tools-other', name: 'Cisco Packet Tracer', sortOrder: 5 },
]

const SOCIAL_LINKS = [
  {
    id: 'social-linkedin',
    platform: 'linkedin',
    label: 'Linkedin',
    url: 'https://www.linkedin.com/in/yeshey-ngedup/',
    iconKey: 'linkedin',
    sortOrder: 1,
    visible: true,
  },
  {
    id: 'social-instagram',
    platform: 'instagram',
    label: 'Instagram',
    url: 'https://www.instagram.com/yeshey.ngedup/',
    iconKey: 'instagram',
    sortOrder: 2,
    visible: true,
  },
  {
    id: 'social-github',
    platform: 'github',
    label: 'Github',
    url: 'https://github.com/yeshey-ngedup',
    iconKey: 'github',
    sortOrder: 3,
    visible: true,
  },
]

export interface SeedResult {
  siteSettings: number
  services: number
  projects: number
  skillGroups: number
  skills: number
  socialLinks: number
}

/**
 * Replaces all content with the transcribed live-site content.
 *
 * Deletes before inserting rather than upserting, so a row the owner added
 * under an id the seed does not use cannot survive a re-seed, and so the
 * result is identical no matter what state the database was in.
 *
 * Only content tables are touched. `users`, `sessions`, `media` and
 * `contactMessages` hold operational data and are left alone — wiping them
 * would destroy real accounts and real inbox messages.
 *
 * `skills` is deleted before `skillGroups` because it holds the foreign key.
 */
export async function seed(db: SeedDatabase): Promise<SeedResult> {
  await db.transaction(async (tx) => {
    await tx.delete(skills)
    await tx.delete(skillGroups)
    await tx.delete(projects)
    await tx.delete(services)
    await tx.delete(socialLinks)
    await tx.delete(siteSettings)

    await tx.insert(siteSettings).values(SETTINGS)
    await tx.insert(services).values(SERVICES)
    await tx.insert(projects).values(PROJECTS)
    await tx.insert(skillGroups).values(SKILL_GROUPS)
    await tx.insert(skills).values(SKILLS)
    await tx.insert(socialLinks).values(SOCIAL_LINKS)
  })

  return {
    siteSettings: 1,
    services: SERVICES.length,
    projects: PROJECTS.length,
    skillGroups: SKILL_GROUPS.length,
    skills: SKILLS.length,
    socialLinks: SOCIAL_LINKS.length,
  }
}

/**
 * CLI entry point for `npm run db:seed`.
 *
 * The handle is imported lazily inside `main()` rather than at module scope
 * so that importing `seed` from a test never opens the singleton client. This
 * project compiles to CommonJS — there is no `"type": "module"` in
 * package.json, because `server.js` depends on that — so `main()` cannot be
 * replaced by a top-level `await` at the call site.
 */
async function main(): Promise<void> {
  const { db } = await import('./client')
  const result = await seed(db)
  const summary = Object.entries(result)
    .map(([table, count]) => `${table}=${count}`)
    .join(' ')
  console.log(`seeded ${summary}`)
  db.$client.close()
}

if (require.main === module) {
  main().catch((error: unknown) => {
    console.error(error)
    process.exitCode = 1
  })
}

export {
  SETTINGS as SEED_SETTINGS,
  SERVICES as SEED_SERVICES,
  PROJECTS as SEED_PROJECTS,
  SKILL_GROUPS as SEED_SKILL_GROUPS,
  SKILLS as SEED_SKILLS,
  SOCIAL_LINKS as SEED_SOCIAL_LINKS,
}