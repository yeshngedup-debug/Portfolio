import type { Metadata } from 'next'
import NewsPanel from '@/components/news-panel'
import ToolFinder from '@/components/tool-finder'
import { getStories, TOPIC_NAMES } from '@/lib/news'

export const metadata: Metadata = {
  title: 'Radar',
  description: 'Recent stories about databases, backend and 2D work, and the tools Yeshey Ngedup builds with.',
}

export const revalidate = 3600

export default async function RadarPage() {
  const stories = await getStories()
  return (
    <>
      <div className="page-head">
        <h1 className="page-title">Radar</h1>
      </div>
      <NewsPanel stories={stories} topics={TOPIC_NAMES} />
      <ToolFinder />
    </>
  )
}
