import { ArrowUpRight } from 'lucide-react'
import type { Project } from '@/content'
import Modal from './modal'
import ProjectArt from './project-art'

export default function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <Modal labelledBy="project-name" onClose={onClose}>
      <div className="modal-media">
        <ProjectArt project={project} sizes="760px" />
      </div>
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
      </div>
    </Modal>
  )
}
