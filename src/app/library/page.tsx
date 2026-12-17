import type { Metadata } from 'next'
import Shelf from '@/components/shelf'
import { services, toolkit } from '@/content'

export const metadata: Metadata = {
  title: 'Library',
  description: 'What Yeshey Ngedup does, and the languages, databases and tools behind it.',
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
          <div className="lib-card rise">
            <Shelf books={services} />
          </div>
        </section>
        <section aria-labelledby="toolkit">
          <div className="page-head">
            <h2 className="page-title" id="toolkit">
              Toolkit
            </h2>
          </div>
          <div className="lib-card rise">
            <Shelf books={toolkit} />
          </div>
        </section>
      </div>
    </>
  )
}
