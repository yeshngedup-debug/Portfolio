import type { Metadata } from 'next'
import ContactForm from '@/components/contact-form'
import ElsewhereCard from '@/components/elsewhere-card'
import EmailCard from '@/components/email-card'
import GlobeCard from '@/components/globe-card'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Yeshey Ngedup about a project.',
}

export default function ContactPage() {
  return (
    <div className="contact">
      <GlobeCard />
      <ContactForm />
      <EmailCard />
      <ElsewhereCard />
    </div>
  )
}
