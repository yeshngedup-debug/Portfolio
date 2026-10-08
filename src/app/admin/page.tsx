import Link from 'next/link'
import { createServerSupabase } from '@/lib/supabase/server'
import styles from './admin.module.css'

export default async function AdminIndex() {
  const supabase = await createServerSupabase()
  const [projects, services, groups, socials, settings, media, messages] = await Promise.all([
    supabase.from('projects').select('id', { count: 'exact', head: true }),
    supabase.from('services').select('id', { count: 'exact', head: true }),
    supabase.from('skill_groups').select('id', { count: 'exact', head: true }),
    supabase.from('social_links').select('id', { count: 'exact', head: true }),
    supabase.from('site_settings').select('id', { count: 'exact', head: true }),
    supabase.from('media').select('id', { count: 'exact', head: true }),
    supabase.from('contact_messages').select('id', { count: 'exact', head: true }),
  ])
  const cards: Array<[string, string, number | null, string]> = [
    ['Projects', '/admin/projects', projects.count, 'project'],
    ['Services', '/admin/services', services.count, 'service'],
    ['Skill groups', '/admin/skills', groups.count, 'group'],
    ['Social links', '/admin/socials', socials.count, 'link'],
    ['Settings rows', '/admin/settings', settings.count, 'row'],
    ['Media assets', '/admin/media', media.count, 'asset'],
    ['Contact messages', '/admin/messages', messages.count, 'message'],
  ]
  return (
    <>
      <h1>Overview</h1>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Section</th>
            <th>Count</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {cards.map(([label, href, count]) => (
            <tr key={href}>
              <td>{label}</td>
              <td>{count ?? '—'}</td>
              <td>
                <Link href={href}>Manage</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
