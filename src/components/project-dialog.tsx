import { ArrowUpRight } from 'lucide-react'
import type { Project } from '@/content'
import Modal from './modal'
import ProjectScreens from './project-screens'

export default function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <Modal className="modal-project" labelledBy="project-name" onClose={onClose}>
      <ProjectScreens project={project} />
      <div className="modal-body">
        <small>
          {project.category}, {project.year}
        </small>
        <h2 id="project-name">{project.name}</h2>
        <p>{project.summary}</p>
        {project.href && (
          <a className="btn" href={project.href}>
            Visit website
            <ArrowUpRight aria-hidden="true" />
          </a>
        )}
        {project.code && (
          <a className="btn btn-quiet" href={project.code}>
            See the code
          </a>
        )}
      </div>
    </Modal>
  )
}
