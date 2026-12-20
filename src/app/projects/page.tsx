import type { Metadata } from 'next'
import ProjectsView from '@/components/projects-view'
import StartCard from '@/components/start-card'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Websites and web platforms built by Yeshey Ngedup.',
}

export default function ProjectsPage() {
  return (
    <>
      <ProjectsView />
      <StartCard />
    </>
  )
}
