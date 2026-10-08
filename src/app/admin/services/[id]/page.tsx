import { notFound } from 'next/navigation'
import { createServerSupabase } from '@/lib/supabase/server'
import { deleteService } from '../actions'
import ServiceForm from '../service-form'
import styles from '../../admin.module.css'

export default async function EditServicePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createServerSupabase()
  const { data: service } = await supabase.from('services').select('*').eq('id', id).limit(1).maybeSingle()
  if (!service) notFound()
  return (
    <>
      <h1>Edit {service.title}</h1>
      <ServiceForm
        id={service.id}
        defaults={{
          indexLabel: service.index_label,
          title: service.title,
          description: service.description,
          tags: Array.isArray(service.tags) ? (service.tags as string[]) : [],
          imageId: service.image_id,
          sortOrder: service.sort_order,
          visible: service.visible,
        }}
      />
      <form action={deleteService.bind(null, service.id)} style={{ marginTop: '1rem' }}>
        <button className={`${styles.button} ${styles.danger}`}>Delete</button>
      </form>
    </>
  )
}
