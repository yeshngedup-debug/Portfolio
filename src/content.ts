/** Everything the site says. Edit text, projects and links here. */

export const SITE_URL = 'https://y3n0portfolio.vercel.app'

export const person = {
  name: 'Yeshey Ngedup',
  firstName: 'Yeshey',
  role: 'Backend & Database Developer',
  email: 'yeshngedup@gmail.com',
  description:
    'Yeshey Ngedup is a computer science student in Bhutan who builds reliable backends, designs clean databases, and creates original 2D assets and animation.',
  quote: 'Build the thing, make it work, make it feel good.',
  timeZone: 'Asia/Thimphu',
  latitude: 27.5142,
  longitude: 90.4336,
}

export const links = [
  { label: 'LinkedIn', href: 'https://linkedin.com/in/yeshey-ngedup-644489414' },
  { label: 'GitHub', href: 'https://github.com/yeshngedup-debug' },
  { label: 'Instagram', href: 'https://www.instagram.com/yeno_2025/' },
]

export const skills = [
  'Backend Architecture',
  'API Design',
  'Database Design',
  'Data Modeling',
  'Query Optimization',
  'Sprite Design',
  'Illustration',
  'Motion Design',
]

export const TOOL_AREAS = ['Languages', 'Backend', 'Databases', 'Infrastructure'] as const
export type Tool = { name: string; area: (typeof TOOL_AREAS)[number]; about: string; href: string }

export const toolbox: Tool[] = [
  { name: 'Golang', area: 'Languages', about: 'Compiled language made for fast, simple servers.', href: 'https://go.dev/' },
  { name: 'JavaScript', area: 'Languages', about: 'The language of the web, in the browser and on the server.', href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
  { name: 'Python', area: 'Languages', about: 'Readable language for scripts, data and services.', href: 'https://www.python.org/' },
  { name: 'SQL', area: 'Languages', about: 'The language for asking relational databases questions.', href: 'https://en.wikipedia.org/wiki/SQL' },
  { name: 'Node.js', area: 'Backend', about: 'Runs JavaScript on the server.', href: 'https://nodejs.org/' },
  { name: 'Nest.js', area: 'Backend', about: 'Structured framework for Node.js APIs.', href: 'https://nestjs.com/' },
  { name: 'PostgreSQL', area: 'Databases', about: 'Open source relational database.', href: 'https://www.postgresql.org/' },
  { name: 'MySQL', area: 'Databases', about: 'Widely used relational database.', href: 'https://www.mysql.com/' },
  { name: 'MongoDB', area: 'Databases', about: 'Document database that stores JSON-like records.', href: 'https://www.mongodb.com/' },
  { name: 'Firebase', area: 'Databases', about: 'Hosted realtime database, sign-in and storage.', href: 'https://firebase.google.com/' },
  { name: 'Supabase', area: 'Databases', about: 'Hosted PostgreSQL with sign-in, storage and APIs.', href: 'https://supabase.com/' },
  { name: 'Prisma', area: 'Backend', about: 'Type-safe database access for Node.js.', href: 'https://www.prisma.io/' },
  { name: 'Docker', area: 'Infrastructure', about: 'Packages an app with everything it needs to run.', href: 'https://www.docker.com/' },
  { name: 'Git', area: 'Infrastructure', about: 'Tracks every change to a codebase.', href: 'https://git-scm.com/' },
  { name: 'Cisco Packet Tracer', area: 'Infrastructure', about: 'Simulates computer networks.', href: 'https://www.netacad.com/cisco-packet-tracer' },
]

const MOTION_SKILLS = ['Sprite Design', 'Illustration', 'Motion Design']

/** Tools and skills counted by area, for the chart on the profile page. */
export const areas = [
  ...TOOL_AREAS.map((area) => ({ label: area as string, count: toolbox.filter((tool) => tool.area === area).length })),
  { label: '2D & motion', count: skills.filter((skill) => MOTION_SKILLS.includes(skill)).length },
]

export const answers = [
  'A backend developer.',
  'A database designer.',
  'A 2D artist and animator.',
  'A computer science student.',
]

export const experience = [
  {
    label: 'Studying',
    title: 'Computer Science Student',
    detail: 'Focused on backend architecture and database design',
    color: '#f2b84b',
  },
  {
    label: 'Building',
    title: 'Mebar Labs',
    detail: 'Prototyping ideas beyond coursework',
    color: '#46d6b0',
  },
  {
    label: 'Competing',
    title: 'National Hackathons',
    detail: 'Turning ideas into working products',
    color: '#ef7fb4',
  },
] as const

export type Project = {
  slug: 'lhakgay' | 'rigpel' | 'phudro-goenpa'
  name: string
  category: 'Web Platform' | 'Website'
  year: number
  summary: string
  image?: { src: string; alt: string }
  href?: string
}

export const projects: Project[] = [
  {
    slug: 'phudro-goenpa',
    name: 'Phudro Goenpa',
    category: 'Website',
    year: 2025,
    summary:
      'A website for Phudro Goenpa, a Buddhist monastery on a mountain ridge in the Paro Valley, with its story, a photo gallery and visitor details.',
    image: {
      src: '/images/phudro-goenpa.webp',
      alt: 'Phudro Goenpa website: the monastery among tall trees under a blue evening sky',
    },
    href: 'https://heritage-r6p0.onrender.com/',
  },
  {
    slug: 'lhakgay',
    name: 'Lhakgay',
    category: 'Web Platform',
    year: 2025,
    summary: 'A web platform with a dashboard for managing projects.',
  },
  {
    slug: 'rigpel',
    name: 'Rigpel',
    category: 'Web Platform',
    year: 2025,
    summary: 'A web platform with tools for managing databases.',
  },
]

export type Book = {
  title: string
  summary: string
  items: string[]
  art: 'network' | 'cylinders' | 'frames' | 'brackets' | 'table' | 'blocks'
  cover: string
  spine: string
  /** Spine text, white unless the spine is light. */
  spineInk?: string
  ink: string
}

export const services: Book[] = [
  {
    title: 'Backend Development',
    summary:
      'I design and build reliable server-side systems, APIs and services that are scalable, maintainable and ready for real-world users.',
    items: ['Golang, JavaScript, Python', 'Node.js, Nest.js, Supabase', 'REST APIs, Docker, Git'],
    art: 'network',
    cover: '#f0c24f',
    spine: '#c8432f',
    ink: '#2a1a10',
  },
  {
    title: 'Database Design',
    summary:
      'I design clean, well-structured schemas and write optimized queries that scale. From relational to document stores, I keep data consistent, secure and fast.',
    items: ['PostgreSQL, MySQL, MongoDB', 'Supabase, Firebase, Prisma', 'ERD, Indexing, Data Modeling'],
    art: 'cylinders',
    cover: '#23524a',
    spine: '#14332e',
    ink: '#f4ead2',
  },
  {
    title: '2D Assets & Animation',
    summary:
      'I create original 2D assets and bring them to life with clean animation, from sprites and illustrations to motion design.',
    items: ['Sprite Design & Illustration', 'Animation & Motion Design', 'Optimized Asset Pipelines'],
    art: 'frames',
    cover: '#e9dfcb',
    spine: '#1c1c1c',
    ink: '#a8341f',
  },
]

export const toolkit: Book[] = [
  {
    title: 'Languages',
    summary: 'What I write day to day.',
    items: ['Golang', 'JavaScript', 'Python', 'Node.js', 'SQL'],
    art: 'brackets',
    cover: '#b9cfe6',
    spine: '#2a4f86',
    ink: '#14284a',
  },
  {
    title: 'Databases',
    summary: 'Where I keep the data.',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Firebase'],
    art: 'table',
    cover: '#b4472b',
    spine: '#8f2f1b',
    ink: '#fff1e0',
  },
  {
    title: 'Tools',
    summary: 'What I build and ship with.',
    items: ['Nest.js', 'Supabase', 'Docker', 'Git', 'Cisco Packet Tracer'],
    art: 'blocks',
    cover: '#1f1f22',
    spine: '#c99a2e',
    spineInk: '#1c1c1c',
    ink: '#f0c24f',
  },
]

export type Award = {
  title: string
  /** Who gave the certificate, or who ran the competition. */
  by: string
  year: number
  summary?: string
  /** Competitions only: the place, and the prize as it was awarded. */
  result?: string
  prize?: string
  /** The first photo is the cover. With several, `label` names each one's button. */
  photos: { src: string; alt: string; label: string }[]
}

/** Add real ones only. See "Add a certificate or competition" in README.md. */
export const certificates: Award[] = []

export const competitions: Award[] = []

export const traits = [
  {
    icon: 'server',
    title: 'Backend',
    text: 'I build reliable APIs and services that keep working once real people start using them.',
    tags: ['Golang', 'Node.js', 'Nest.js'],
  },
  {
    icon: 'database',
    title: 'Databases',
    text: 'I model data cleanly, so schemas stay consistent, secure and fast as they grow.',
    tags: ['PostgreSQL', 'MongoDB', 'Prisma'],
  },
  {
    icon: 'brush',
    title: '2D & Motion',
    text: 'I create original 2D assets and animations that make products feel polished.',
    tags: ['Sprites', 'Illustration', 'Animation'],
  },
  {
    icon: 'lightbulb',
    title: 'Curiosity',
    text: 'Beyond coursework, I prototype ideas for Mebar Labs and compete in national hackathons.',
    tags: ['Mebar Labs', 'Hackathons'],
  },
] as const

export const values = ['Clean schemas', 'Thoughtful transitions', 'Products that hold up in the real world']
