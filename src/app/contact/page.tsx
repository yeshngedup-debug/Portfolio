import type { Metadata } from 'next'
import { ArrowUpRight } from 'lucide-react'
import ContactForm from '@/components/contact-form'
import { links, person } from '@/content'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Yeshey Ngedup about a project.',
}

export default function ContactPage() {
  return (
    <>
      <div className="page-head">
        <h1 className="page-title">Have a project in mind?</h1>
      </div>
      <div className="contact">
        <ContactForm />
        <aside className="card reach" aria-label="Other ways to reach me">
          <p>I work with businesses and startups to turn ideas into products that actually work and scale.</p>
          <ul>
            {[{ label: person.email, href: `mailto:${person.email}` }, ...links].map((link) => (
              <li key={link.href}>
                <a href={link.href}>
                  {link.label}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </>
  )
}
