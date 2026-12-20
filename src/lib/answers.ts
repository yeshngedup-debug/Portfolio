import { areas, certificates, collaborations, competitions, experience, links, person, projects, services, toolbox, values } from '@/content'

export type Line = {
  text: string
  /** Leads somewhere. */
  href?: string
  /** Makes it a row: the text in bold with this below. */
  detail?: string
  /** A follow-up question, asked when the row is pressed. */
  ask?: string
  /** Small buttons after the text; each asks about itself. */
  chips?: string[]
}

/** Questions offered as buttons in the console. */
export const PROMPTS = ['Who is Yeshey?', 'Show the projects', 'Which tools?', 'Which teams?', 'What have you won?', 'How do I get in touch?']

const clean = (text: string) => ` ${text.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()} `
const says = (question: string, ...words: string[]) => words.some((word) => question.includes(` ${word} `))

// words in event names that people also use for other things
const COMMON = ['bhutan', 'challenge', 'hackathon', 'level', 'show', 'tech', 'your']

/** The event or group a question names, by its full name or by a word only it has. */
function findEvent(question: string) {
  const words = question.trim().split(' ')
  return (
    collaborations.find(({ event, group }) => question.includes(clean(event)) || (group && group !== 'Mebar Labs' && question.includes(clean(group)))) ??
    collaborations.find(({ event }) =>
      clean(event)
        .trim()
        .split(' ')
        .some((key) => key.length > 2 && !/^\d+$/.test(key) && !COMMON.includes(key) && words.some((word) => word === key || (word.length > 5 && key.includes(word)))),
    ) ??
    collaborations.find(({ people }) => people.some((name) => question.includes(clean(name.replace(/\(.*\)/, '')))))
  )
}

function tellTime() {
  const time = new Intl.DateTimeFormat('en-GB', { timeZone: person.timeZone, hour: '2-digit', minute: '2-digit' })
  return time.format(new Date())
}

/** Answers from the site's own content by looking for keywords. No AI service is involved. */
export function answer(input: string): Line[] {
  const question = clean(input)

  const about = [{ text: person.description }, { text: 'Open the profile', href: '/profile' }]

  // a name is the most specific thing someone can ask about
  const project = projects.find(({ name }) => question.includes(clean(name)) || says(question, clean(name).trim().split(' ')[0]!))
  if (project) {
    return [
      { text: `${project.name}. ${project.category}, ${project.year}.` },
      { text: project.summary },
      project.href ? { text: 'Visit website', href: project.href } : { text: 'See all projects', href: '/projects' },
    ]
  }
  if (says(question, 'contact', 'touch', 'email', 'mail', 'hire', 'message', 'reach', 'linkedin', 'github', 'instagram', 'social')) {
    return [
      { text: 'Send a message', href: '/contact' },
      { text: person.email, href: `mailto:${person.email}` },
      ...links.map(({ label, href }) => ({ text: label, href })),
    ]
  }
  const tool = toolbox.find(({ name }) => question.includes(clean(name)) || (name.endsWith('.js') && says(question, name.slice(0, -3).toLowerCase())))
  if (tool) return [{ text: `${tool.name} is in the toolbox. ${tool.about}` }, { text: `About ${tool.name}`, href: tool.href }]

  for (const [list, name, ...words] of [
    [certificates, 'certificates', 'certificate', 'certificates', 'certified', 'certification', 'certifications'],
    [competitions, 'competitions', 'competition', 'competitions', 'compete', 'prize', 'prizes', 'award', 'awards', 'won', 'win'],
  ] as const) {
    if (!says(question, ...words)) continue
    const found = list.map(({ title, by, year, result }) => ({ text: title, detail: `${result ? `${result}. ` : ''}${by}, ${year}` }))
    return [...(found.length ? found : [{ text: `The ${name} are coming soon.` }]), { text: `Open ${name}`, href: `/library#${name}` }]
  }

  const event = findEvent(question)
  if (event) {
    const { group, people, place, when, summary, href } = event
    return [
      { text: summary ?? event.event },
      ...(people.length ? [{ text: group ?? event.event, detail: `With ${people.join(', ')}` }] : []),
      ...(when ? [{ text: place ?? 'When', detail: when }] : []),
      ...(href ? [{ text: 'Read about it', href }] : []),
      { text: 'Open collaborations', href: '/collaborations' },
    ]
  }

  if (says(question, 'collaboration', 'collaborations', 'collabs', 'team', 'teams', 'group', 'groups', 'event', 'events', 'hackathon', 'hackathons', 'teammate', 'teammates', 'friends')) {
    return [
      ...collaborations.map(({ event, group, when }) => ({ text: event, detail: [group && `With ${group}`, when].filter(Boolean).join(', '), ask: event })),
      { text: 'Open collaborations', href: '/collaborations' },
    ]
  }

  // narrow questions first: 'work', 'made' and 'do' below also turn up in these
  if (says(question, 'where', 'bhutan', 'location', 'based', 'live', 'lives', 'time', 'timezone')) {
    return [{ text: `In Bhutan, where it is ${tellTime()} now.` }]
  }
  if (says(question, 'care', 'cares', 'values', 'quote', 'motto', 'why')) {
    return [{ text: person.quote }, { text: `${values.join('. ')}.` }]
  }
  if (says(question, 'experience', 'study', 'studying', 'student', 'school', 'university', 'education', 'job')) {
    return [...experience.map(({ label, title, detail }) => ({ text: title, detail: `${label}. ${detail}` })), { text: 'Open the profile', href: '/profile' }]
  }
  if (says(question, 'who')) return about
  if (says(question, 'project', 'projects', 'work', 'built', 'build', 'portfolio', 'websites', 'made')) {
    return [...projects.map(({ name, category, year }) => ({ text: name, detail: `${category}, ${year}`, ask: name })), { text: 'Open projects', href: '/projects' }]
  }
  if (says(question, 'tool', 'tools', 'stack', 'tech', 'technology', 'technologies', 'language', 'languages', 'database', 'databases', 'framework', 'frameworks')) {
    return [
      ...areas
        .map(({ label }) => ({ label, names: toolbox.filter(({ area }) => area === label).map(({ name }) => name) }))
        .filter(({ names }) => names.length)
        .map(({ label, names }) => ({ text: label, chips: names })),
      { text: 'Search the toolbox', href: '/library#toolbox' },
    ]
  }
  if (says(question, 'skill', 'skills', 'service', 'services', 'offer', 'learning', 'design', 'ui', 'ux', 'slides', 'slide', 'presentation', 'backend', 'security', 'cybersecurity', 'cyber', 'hacking', 'kali') || /(you|yeshey|he|she|they) do $/.test(question)) {
    return [...services.map(({ title, summary }) => ({ text: title, detail: summary })), { text: 'Open the library', href: '/library' }]
  }
  if (says(question, 'yeshey', 'ngedup', 'about', 'name', 'yourself')) return about
  if (says(question, 'hi', 'hello', 'hey', 'kuzuzangpo')) return [{ text: 'Kuzuzangpo la! Ask about the projects, the tools or how to get in touch.' }]
  return [{ text: 'I only know what is on this site. Try one of these.' }, { text: '', chips: ['Projects', 'Tools', 'Teams', 'Experience', 'Contact'] }]
}
