import type { Metadata } from 'next'
import Bookshelf from '@/components/bookshelf'
import LabDiagram from '@/components/lab-diagram'
import StartCard from '@/components/start-card'
import ToolFinder from '@/components/tool-finder'

export const metadata: Metadata = {
  title: 'Library',
  description: 'What Yeshey Ngedup does, the tools behind it, and the certificates and competitions along the way.',
}

export default function LibraryPage() {
  return (
    <>
      <div className="page-head big-head">
        <h1 className="page-title">Library</h1>
        <p className="page-note">Scroll, or pick a book, to see what is inside.</p>
      </div>
      <Bookshelf />
      <LabDiagram />
      <ToolFinder />
      <StartCard />
    </>
  )
}
