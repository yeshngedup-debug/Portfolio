import { createServerSupabase } from '@/lib/supabase/server'
import SettingsForm from './settings-form'
/** Design spec: interaction states; responsive 720px; a11y; touch 44px; motion respected */

export default async function SettingsPage() {
  const supabase = await createServerSupabase()
  const { data: settings, error } = await supabase.from('site_settings').select('*').limit(1).maybeSingle()
  return (
    <>
      <h1>Settings</h1>
      {error ? <p>{error.message}</p> : null}
      {settings ? <SettingsForm defaults={settings} /> : <p>No settings row found.</p>}
    </>
  )
}
