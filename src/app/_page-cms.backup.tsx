import { db } from '@/server/db/client'
import { projects, services, siteSettings, skillGroups, skills, socialLinks } from '@/server/db/schema'
import RisingLines from '@/components/fx/RisingLines'

export default async function Page() {
  const settings = await db.query.siteSettings.findFirst()
  const allServices = await db.query.services.findMany({ orderBy: (s, { asc }) => [asc(s.sortOrder)] })
  const allProjects = await db.query.projects.findMany({ orderBy: (p, { asc }) => [asc(p.sortOrder)], where: (p, { isNotNull }) => isNotNull(p.publishedAt) })
  const allGroups = await db.query.skillGroups.findMany({ orderBy: (g, { asc }) => [asc(g.sortOrder)] })
  const allSkills = await db.query.skills.findMany({ orderBy: (s, { asc }) => [asc(s.sortOrder)] })
  const skillsByGroup = new Map<string, typeof allSkills>()
  for (const skill of allSkills) {
    const bucket = skillsByGroup.get(skill.groupId) ?? []
    bucket.push(skill)
    skillsByGroup.set(skill.groupId, bucket)
  }
  const allSocials = await db.query.socialLinks.findMany({ orderBy: (s, { asc }) => [asc(s.sortOrder)], where: (s, { eq }) => eq(s.visible, true) })

  if (!settings) {
    return (
      <main className="mx-auto flex min-h-screen max-w-4xl items-center justify-center px-6 py-20">
        <p className="text-foreground/80">No site settings found. Run <code>npm run db:seed</code>.</p>
      </main>
    )
  }

  const publishedProjects = allProjects.filter((p) => p.publishedAt !== null)

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Hero */}
      <section id="Home" className="relative flex min-h-[90svh] flex-col items-start justify-center px-6 py-20">
        <RisingLines
          className="absolute inset-0"
          particles={500}
          color="#C1BBAE"
          showHorizon
          horizonColor="#E5E4DF"
          riseSpeed={25}
          opacity={100}
          scale={7}
          horizonOpacity={85}
        />
        <div className="relative z-10 mx-auto w-full max-w-4xl">
          <h1 className="font-montreal text-6xl uppercase leading-none tracking-tight text-foreground md:text-8xl clip-reveal">
            {settings.heroName}
          </h1>
          <div className="mt-4 text-lg text-accent-600 md:text-xl">
            {settings.heroRoleLines.join(' ')}
          </div>
          <p className="mt-6 max-w-2xl text-base text-foreground/80">
            {settings.heroBio}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#Contact" className="rounded-full bg-accent-600 px-6 py-3 text-sm font-semibold uppercase text-background transition hover:brightness-110">
              {settings.heroCtaLabel}
            </a>
            <span className="text-sm text-secondary-400 animate-pulse-subtle">
              {settings.availabilityLabel} · {settings.availabilityHref}
            </span>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="Services" className="border-t border-white/10 bg-[#232328] px-6 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-montreal text-4xl uppercase text-foreground">{settings.servicesHeading}</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {allServices.filter((s) => s.visible).map((service) => (
              <article key={service.id} className="rounded-2xl border border-white/10 p-6">
                <span className="text-xs text-accent-400">{service.indexLabel}</span>
                <h3 className="mt-3 font-montreal text-2xl uppercase">{service.title}</h3>
                <p className="mt-3 text-sm text-foreground/70">{service.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-white/5 px-3 py-1 text-xs text-secondary-400">{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Works */}
      <section id="Works" className="border-t border-white/10 bg-[#232328] px-6 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-montreal text-4xl uppercase text-foreground">{settings.worksHeading}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {publishedProjects.map((project) => (
              <article key={project.id} className="rounded-2xl border border-white/10 p-6">
                <div className="flex items-center justify-between text-xs text-accent-400">
                  <span>{project.category}</span>
                  <span>{project.year}</span>
                </div>
                <h3 className="mt-3 font-montreal text-3xl uppercase">{project.title}</h3>
                <p className="mt-3 text-sm text-foreground/70">{project.summary}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span key={tech} className="rounded-full bg-white/5 px-3 py-1 text-xs text-secondary-400">{tech}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="Skills" className="border-t border-white/10 bg-[#232328] px-6 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-montreal text-4xl uppercase text-foreground">{settings.skillsHeading}</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3">
            {allGroups.map((group) => (
              <div key={group.id}>
                <h3 className="font-montreal text-xl uppercase text-accent-400">{group.title}</h3>
                <ul className="mt-4 space-y-2">
                  {(skillsByGroup.get(group.id) ?? []).map((skill) => (
                    <li key={skill.id} className="text-sm text-foreground/80">{skill.name}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="About" className="border-t border-white/10 bg-[#232328] px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-montreal text-4xl uppercase text-foreground">{settings.aboutHeading}</h2>
          <div className="mt-8 space-y-6">
            {settings.aboutBlocks.map((block, idx) =>
              block.type === 'subheading' ? (
                <h3 key={idx} className="font-montreal text-xl uppercase text-accent-400">{block.text}</h3>
              ) : (
                <p key={idx} className="text-base text-foreground/80">{block.text}</p>
              ),
            )}
          </div>
          <blockquote className="mt-10 border-l-2 border-accent-600 pl-6 font-montreal text-2xl uppercase italic text-foreground">
            “{settings.philosophyQuote}”
          </blockquote>
        </div>
      </section>

      {/* Closer + Contact */}
      <section id="Closer" className="border-t border-white/10 bg-[#232322] px-6 py-16 text-center">
        <h2 className="max-w-[14ch] mx-auto font-montreal text-5xl uppercase text-foreground">{settings.closerHeading}</h2>
      </section>

      <section id="Contact" aria-labelledby="contact-heading" className="border-t border-white/10 bg-[#232322] px-6 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="contact-heading" className="font-montreal text-4xl uppercase">{settings.contactHeading}</h2>
          <p className="mt-4 text-sm text-foreground/60">Reach out via email or social links below.</p>
          <div className="mt-8 flex justify-center gap-4">
            {allSocials.map((link) => (
              <a key={link.id} href={link.url} className="rounded-full border border-white/10 px-5 py-2 text-sm text-secondary-400 transition hover:text-foreground">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#232322] px-6 py-8 text-xs text-foreground/50">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <span>Local time: {settings.localTimeZone}</span>
          <span>{settings.footerNote || '© Yeshey Ngedup'}</span>
        </div>
      </footer>
    </main>
  )
}
