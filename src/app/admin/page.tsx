import CMSEditor from './cms-editor'
import Link from 'next/link'
import { createServerSupabase } from '@/lib/supabase/server'
import styles from './admin.module.css'

export default async function AdminIndex() {
  return (
    <>
      <div className="flex items-center mb-6">
        <Link href="/admin/projects" className="mr-4">
          Back to Projects
        </Link>
        <h1 className="text-2xl font-bold">Admin CMS</h1>
      </div>
      <CMSEditor />
    </>
  )
}
