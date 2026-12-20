/** Everything the site says. Edit text, projects and links here. */

export const SITE_URL = 'https://y3n0portfolio.vercel.app'

export const person = {
  name: 'Yeshey Ngedup',
  firstName: 'Yeshey',
  role: 'Cybersecurity student at GCIT',
  /** The first thing a visitor reads. Say only what is true today: a student, still learning. */
  offer: 'I study cybersecurity and design interfaces.',
  offerDetail: 'A student at GCIT in Bhutan. Good at UI/UX and slides, and learning Kali Linux, VirtualBox and OWASP.',
  email: 'yeshngedup@gmail.com',
  description:
    'Yeshey Ngedup is a cybersecurity student at GCIT in Bhutan who is good at UI/UX and slide design, is learning Kali Linux, VirtualBox and OWASP, and is a beginner in backend and databases.',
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

/** The GitHub account behind the "Latest code" card. Only the repositories described here are shown, newest first. */
export const github = 'yeshngedup-debug'
export const repositories: Record<string, { name: string; about: string }> = {
  TREE: { name: 'BI Tree', about: 'A community platform where shared ideas grow leaves on a 3D tree' },
  YPC: { name: 'YPC', about: 'A demo site for a builder community in Thimphu' },
  Heritage: { name: 'Phudro Goenpa', about: 'The monastery website' },
  Portfolio: { name: 'This portfolio', about: 'Every page you see here' },
}

/** Who took part in an event, as marks in groups. */
export type Chart = {
  unit: 'team' | 'person'
  /** How the 3D drawing sets them out: the best on a podium, rows of people, or teams in a ring. */
  shape: 'podium' | 'audience' | 'ring'
  /** True when the first group is in order, best first. */
  ranked?: boolean
  /** `ours` is the place of our own mark in its group, counted from 0. */
  groups: { label: string; count: number; ours?: number }[]
  /** How many marks are ours, and what they are called. */
  mine: number
  us: string
}
export type Step = { when: string; title: string; text: string; href?: string; chart?: Chart }

/** In order. Only dated things that happened, with the numbers GCIT published. */
export const journey: Step[] = [
  { when: '2025', title: 'First platforms', text: 'I made the website for Phudro Goenpa, and Rigpel.' },
  {
    when: 'April 2026',
    title: 'Third place',
    text: 'Out of 24 teams at the AI4Tarayana Challenge, 10 reached the finals. Mebar Labs came third with Lhakgay.',
    href: 'https://www.gcit.edu.bt/post/events/41',
    chart: {
      unit: 'team',
      shape: 'podium',
      ranked: true,
      groups: [
        { label: 'Top three', count: 3, ours: 2 },
        { label: 'Reached the finals', count: 7 },
        { label: 'Took part', count: 14 },
      ],
      mine: 1,
      us: 'Mebar Labs, third',
    },
  },
  {
    when: 'May 2026',
    title: 'Youth Tech-novation',
    text: 'Level 2 training in digital skills, with 47 people. All five of Mebar Labs were there.',
    href: 'https://www.gcit.edu.bt/post/events/63',
    chart: {
      unit: 'person',
      shape: 'audience',
      groups: [
        { label: 'Mebar Labs', count: 5, ours: 0 },
        { label: 'Everyone else', count: 42 },
      ],
      mine: 5,
      us: 'The five of us',
    },
  },
  {
    when: 'October 2026',
    title: 'Bhutan CTF',
    text: 'Two days of security challenges. ZeroDays finished in the top three of the nine GCIT teams.',
    href: 'https://www.gcit.edu.bt/post/events/103',
    chart: {
      unit: 'team',
      shape: 'podium',
      groups: [
        { label: 'Top three from GCIT', count: 3, ours: 1 },
        { label: 'Other GCIT teams', count: 6 },
      ],
      mine: 1,
      us: 'ZeroDays, one of the top three',
    },
  },
  {
    when: 'November 2026',
    title: 'Show Me Your Agent',
    text: 'Three days of building AI agents, with 12 teams of students and alumni. We were Group 10.',
    href: 'https://www.gcit.edu.bt/post/events/119',
    chart: { unit: 'team', shape: 'ring', groups: [{ label: '12 teams', count: 12, ours: 9 }], mine: 1, us: 'Group 10' },
  },
]

export const TOOL_AREAS = ['Security', 'Languages', 'Backend', 'Databases', 'Infrastructure'] as const
export type Tool = { name: string; area: (typeof TOOL_AREAS)[number]; about: string; href: string }

/** Only what I use or am learning. */
export const toolbox: Tool[] = [
  { name: 'Kali Linux', area: 'Security', about: 'Linux system made for security testing.', href: 'https://www.kali.org/' },
  { name: 'VirtualBox', area: 'Security', about: 'Runs other systems inside your own, safe to practise in.', href: 'https://www.virtualbox.org/' },
  { name: 'OWASP', area: 'Security', about: 'Open guides to the most common web security risks.', href: 'https://owasp.org/' },
  { name: 'Golang', area: 'Languages', about: 'Compiled language made for fast, simple servers.', href: 'https://go.dev/' },
  { name: 'JavaScript', area: 'Languages', about: 'The language of the web, in the browser and on the server.', href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
  { name: 'Python', area: 'Languages', about: 'Readable language for scripts, data and services.', href: 'https://www.python.org/' },
  { name: 'SQL', area: 'Languages', about: 'The language for asking relational databases questions.', href: 'https://en.wikipedia.org/wiki/SQL' },
  { name: 'Node.js', area: 'Backend', about: 'Runs JavaScript on the server.', href: 'https://nodejs.org/' },
  { name: 'Nest.js', area: 'Backend', about: 'Structured framework for Node.js APIs.', href: 'https://nestjs.com/' },
  { name: 'PostgreSQL', area: 'Databases', about: 'Open source relational database.', href: 'https://www.postgresql.org/' },
  { name: 'MongoDB', area: 'Databases', about: 'Document database that stores JSON-like records.', href: 'https://www.mongodb.com/' },
  { name: 'Docker', area: 'Infrastructure', about: 'Packages an app with everything it needs to run.', href: 'https://www.docker.com/' },
  { name: 'Git', area: 'Infrastructure', about: 'Tracks every change to a codebase.', href: 'https://git-scm.com/' },
  { name: 'Cisco Packet Tracer', area: 'Infrastructure', about: 'Simulates computer networks.', href: 'https://www.netacad.com/cisco-packet-tracer' },
]

/** Tools counted by area, for the chart on the profile page. */
export const areas = TOOL_AREAS.map((area) => ({ label: area, count: toolbox.filter((tool) => tool.area === area).length }))

export const experience = [
  {
    label: 'Studying at GCIT',
    title: 'Cybersecurity Student',
    detail: 'Learning Kali Linux, VirtualBox and OWASP',
  },
  {
    label: 'Team, April to October 2026',
    title: 'Mebar Labs',
    detail: 'Prototyped ideas beyond coursework',
  },
  {
    label: 'Competing',
    title: 'AI4Tarayana Challenge',
    detail: 'Won third place with Mebar Labs, April 2026',
  },
] as const

export type Project = {
  slug: 'lhakgay' | 'rigpel' | 'phudro-goenpa' | 'ypc'
  name: string
  category: 'Web Platform' | 'Website'
  year: number
  summary: string
  image?: { src: string; alt: string }
  /** Real screens of the site joined into one tall picture, which scrolls when pointed at. */
  walk?: { src: string; width: number; height: number }
  /** The same for a phone. */
  phone?: { src: string; width: number; height: number }
  /** The place it won, and among how many teams. */
  won?: { place: number; of: number }
  href?: string
  /** Public source code. */
  code?: string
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
    walk: { src: '/images/phudro-goenpa-walk.webp', width: 1200, height: 2767 },
    phone: { src: '/images/phudro-goenpa-phone.webp', width: 560, height: 6949 },
    href: 'https://heritage-r6p0.onrender.com/',
    code: 'https://github.com/yeshngedup-debug/Heritage',
  },
  {
    slug: 'ypc',
    name: 'YPC',
    category: 'Website',
    year: 2026,
    summary: 'A demo website for a builder community in Thimphu, with weekly sessions, roadmaps and a photo wall.',
    image: { src: '/images/ypc.webp', alt: 'YPC demo website: large white and orange letters that say Find work, build teams' },
    walk: { src: '/images/ypc-walk.webp', width: 1200, height: 3286 },
    phone: { src: '/images/ypc-phone.webp', width: 560, height: 9643 },
    href: 'https://ypc-phi.vercel.app/',
    code: 'https://github.com/yeshngedup-debug/YPC',
  },
  {
    slug: 'lhakgay',
    name: 'Lhakgay',
    category: 'Web Platform',
    year: 2026,
    summary: 'An AI reading app for rural students, built with Mebar Labs. It won third place out of 24 teams at the AI4Tarayana Challenge 2026.',
    won: { place: 3, of: 24 },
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

/** What I do, strongest first. `pitch` is for the dashboard, `summary` for the library. */
export const services: (Book & { pitch: string })[] = [
  {
    title: 'UI/UX & Slides',
    pitch: 'What I am best at. At our events I made and edited the slides for whoever presented for my group.',
    summary: 'I am good at UI/UX and slide design. At our events I made and edited all the slides for whoever presented for my group.',
    items: ['UI/UX design', 'Slide design'],
    art: 'frames',
    cover: '#e9dfcb',
    spine: '#1c1c1c',
    ink: '#a8341f',
  },
  {
    title: 'Cybersecurity',
    pitch: 'What I study at GCIT and focus on now. I am learning Kali Linux, VirtualBox and OWASP.',
    summary: 'This is what I study at GCIT and focus on now. I also took part in the Bhutan CTF 2026 with ZeroDays.',
    items: ['Kali Linux', 'VirtualBox', 'OWASP'],
    art: 'network',
    cover: '#f0c24f',
    spine: '#c8432f',
    ink: '#2a1a10',
  },
  {
    title: 'Backend & Databases',
    pitch: 'I am a beginner here. I am okay in Golang, and I work with PostgreSQL and MongoDB.',
    summary: 'I am a beginner in both. Golang is the language I am most comfortable with, and the databases I work with are PostgreSQL and MongoDB.',
    items: ['Golang', 'PostgreSQL', 'MongoDB'],
    art: 'cylinders',
    cover: '#23524a',
    spine: '#14332e',
    ink: '#f4ead2',
  },
]

export const toolkit: Book[] = [
  {
    title: 'Languages',
    summary: 'What I write code in. Golang is the one I am most comfortable with.',
    items: ['Golang', 'JavaScript', 'Python', 'SQL'],
    art: 'brackets',
    cover: '#b9cfe6',
    spine: '#2a4f86',
    ink: '#14284a',
  },
  {
    title: 'Databases',
    summary: 'The two I am learning.',
    items: ['PostgreSQL', 'MongoDB'],
    art: 'table',
    cover: '#b4472b',
    spine: '#8f2f1b',
    ink: '#fff1e0',
  },
  {
    title: 'Tools',
    summary: 'What I practise and build with.',
    items: ['Kali Linux', 'VirtualBox', 'Git', 'Docker', 'Cisco Packet Tracer'],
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
  /** Can be empty until there are photos. The first is the cover. With several, `label` names each one's button. */
  photos: { src: string; alt: string; label: string }[]
}

/** Add real ones only. See "Add a certificate or competition" in README.md. */
export const certificates: Award[] = []

export const competitions: Award[] = [
  {
    title: 'AI4Tarayana Challenge',
    by: 'GCIT and Tarayana Foundation',
    year: 2026,
    summary: 'I won third place out of 24 teams with Mebar Labs. We built Lhakgay, an AI reading app for rural students.',
    result: 'Third place',
    prize: 'Nu. 50,000 for the team',
    photos: [],
  },
]

export type Collaboration = {
  /** The event, or the group itself when it is not about one event. */
  event: string
  /** Whatever is left out below is not shown. */
  group?: string
  /** Everyone in the group apart from me, only with their permission. */
  people: string[]
  role?: string
  place?: string
  /** As it should read, such as 'April 2026'. */
  when?: string
  summary?: string
  /** A few words for the back of the shirt. */
  result?: string
  photo?: { src: string; alt: string }
  href?: string
}

const mebarLabs = ['Tashi Tshering (leader)', 'Lhendup Tashi', 'Tshewang Dorji', 'Kuenzang Wangdi']

/** Add real ones only. See "Add a collaboration" in README.md. */
export const collaborations: Collaboration[] = [
  {
    event: 'Mebar Labs',
    summary: 'My first group. We started it in April 2026 to prototype ideas beyond coursework, and closed it that October.',
    people: mebarLabs,
    role: 'Member',
    when: 'April to October 2026',
    result: 'April to October 2026',
  },
  {
    event: 'AI4Tarayana Challenge 2026',
    group: 'Mebar Labs',
    summary: 'We won third place out of 24 teams with Lhakgay, an AI reading app for rural students.',
    people: mebarLabs,
    place: 'GCIT, Thimphu',
    when: 'April 2026',
    result: 'Third of 24 teams',
    href: 'https://www.gcit.edu.bt/post/events/41',
  },
  {
    event: 'Youth Tech-novation, Level 2',
    group: 'Mebar Labs',
    summary: 'Training in advanced digital skills and entrepreneurship, led by the Ministry of Education and Skills Development with UNICEF Bhutan.',
    people: mebarLabs,
    place: 'GCIT, Thimphu',
    when: 'May 2026',
    result: 'May 2026 in Thimphu',
    href: 'https://www.gcit.edu.bt/post/events/63',
  },
  {
    event: 'Bhutan CTF 2026',
    group: 'ZeroDays',
    summary: 'A two-day Capture the Flag challenge in cybersecurity, run by the GovTech Agency for three colleges. We met there, formed ZeroDays, and finished in the top three of the nine GCIT teams.',
    people: ['Tandin Dorji', 'Yonten Choden', 'Kinley Jurmey Namgyel'],
    role: 'Member',
    when: 'October 2026',
    result: 'Top three of nine GCIT teams',
    href: 'https://www.gcit.edu.bt/post/events/103',
  },
  {
    event: 'Show Me Your Agent Hackathon',
    group: 'Group 10',
    summary: 'Three days of building AI agents for Bhutanese organisations, with 12 teams of students and alumni.',
    people: ['Tshering Dorji', 'Abijeet Gautam', 'Namgyel'],
    role: 'Member',
    place: 'GCIT, Thimphu',
    when: '10 to 12 November 2026',
    result: 'Three days, 12 teams',
    href: 'https://www.gcit.edu.bt/post/events/119',
  },
]

/** The profile. Honest about the level of each. */
export const traits = [
  {
    title: 'Best at UI/UX and slides',
    text: 'At our events I made and edited all the slides for whoever presented for my group.',
  },
  {
    title: 'Focused on cybersecurity',
    text: 'I study at GCIT, and this is my focus now. I am learning Kali Linux, VirtualBox and the OWASP guides.',
  },
  {
    title: 'A beginner in backend and databases',
    text: 'I am okay in Golang, and I work with PostgreSQL and MongoDB.',
  },
  {
    title: 'Very new to 2D and motion',
    text: 'So far I have made one poster.',
  },
] as const

export const values = ['Clean schemas', 'Thoughtful transitions', 'Products that hold up in the real world']
