import type { Metadata } from 'next'
import Awards from '@/components/awards'
import Shelf from '@/components/shelf'
import ToolFinder from '@/components/tool-finder'
import { certificates, competitions, services, toolkit } from '@/content'

export const metadata: Metadata = {
  title: 'Library',
  description: 'What Yeshey Ngedup does, the tools behind it, and the certificates and competitions along the way.',
}

export default function LibraryPage() {
  return (
    <>
      <h1 className="sr-only">Library</h1>
      <div className="lib">
        <section aria-labelledby="services">
          <div className="page-head">
            <h2 className="page-title" id="services">
              What I Do
            </h2>
          </div>
          <Shelf books={services} />
        </section>
        <section aria-labelledby="toolkit">
          <div className="page-head">
            <h2 className="page-title" id="toolkit">
              Toolkit
            </h2>
          </div>
          <Shelf books={toolkit} />
        </section>
        <section aria-labelledby="certificates">
          <div className="page-head">
            <h2 className="page-title" id="certificates">
              Certificates
            </h2>
          </div>
          <Awards awards={certificates} kind="seal" empty="Certificates are coming soon." />
        </section>
        <section aria-labelledby="competitions">
          <div className="page-head">
            <h2 className="page-title" id="competitions">
              Competitions
            </h2>
          </div>
          <Awards awards={competitions} kind="cup" empty="Results, prizes and certificates from competitions are coming soon." />
        </section>
      </div>
      <ToolFinder />
    </>
  )
}
