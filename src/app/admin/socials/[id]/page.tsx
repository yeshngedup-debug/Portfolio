import { notFound } from 'next/navigation'
import { createServerSupabase } from '@/lib/supabase/server'
import { deleteSocial } from '../actions'
import SocialForm from '../social-form'
import styles from '../../admin.module.css'

export default async function EditSocialPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createServerSupabase()
  const { data: social } = await supabase.from('social_links').select('*').eq('id', id).limit(1).maybeSingle()
  if (!social) notFound()
  return (
    <>
      <h1>Edit {social.label}</h1>
      <SocialForm
        id={social.id}
        defaults={{
          platform: social.platform,
          label: social.label,
          url: social.url,
          iconKey: social.icon_key,
          sortOrder: social.sort_order,
          visible: social.visible,
        }}
      />
      <form action={deleteSocial.bind(null, social.id)} style={{ marginTop: '1rem' }}>
        <button className={`${styles.button} ${styles.danger}`}>Delete</button>
      </form>
    </>
  )
}
