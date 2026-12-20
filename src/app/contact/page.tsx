import type { Metadata } from 'next'
import ContactForm from '@/components/contact-form'
import ReachCard from '@/components/reach-card'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Yeshey Ngedup about a project.',
}

export default function ContactPage() {
  return (
    <>
      <div className="page-head big-head contact-head">
        <h1 className="page-title">Have a project in mind?</h1>
        <p className="page-note">Write to me about a project, a team or an event.</p>
      </div>
      <ContactForm />
      <ReachCard />
    </>
  )
}
