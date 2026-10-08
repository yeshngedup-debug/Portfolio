import { notFound } from 'next/navigation'
import { createServerSupabase } from '@/lib/supabase/server'
import { deleteProject } from '../actions'
import ProjectForm from '../project-form'
import styles from '../../admin.module.css'

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createServerSupabase()
  const { data: project } = await supabase.from('projects').select('*').eq('id', id).limit(1).maybeSingle()
  if (!project) notFound()
  return (
    <>
      <h1>Edit {project.title}</h1>
      <ProjectForm
        id={project.id}
        defaults={{
          slug: project.slug,
          title: project.title,
          category: project.category,
          year: project.year,
          tag: project.tag,
          status: project.status,
          summary: project.summary,
          body: project.body,
          stack: Array.isArray(project.stack) ? (project.stack as string[]) : [],
          links: Array.isArray(project.links) ? (project.links as Array<{ label: string; url: string }>) : [],
          featured: project.featured,
          sortOrder: project.sort_order,
          published: project.published_at !== null,
          seoTitle: project.seo_title,
          seoDescription: project.seo_description,
        }}
      />
      <form action={deleteProject.bind(null, project.id)} style={{ marginTop: '1rem' }}>
        <button className={`${styles.button} ${styles.danger}`}>Delete</button>
      </form>
    </>
  )
}
