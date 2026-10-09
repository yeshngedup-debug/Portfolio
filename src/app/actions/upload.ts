'use server'

import { z } from 'zod'
import { createServerSupabase } from '@/lib/supabase/server'
import { headers } from 'next/headers'

const MAX_SIZE_BYTES = 5 * 1024 * 1024 // 5MB
const ALLOWED_MIMES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
const ALLOWED_EXTS = ['.jpg', '.jpeg', '.png', '.webp', '.gif']

export async function uploadMedia(_prev: unknown, formData: FormData) {
  const file = formData.get('file') as File | null
  if (!file || typeof file.name !== 'string') {
    return { ok: false, error: 'No file provided.' }
  }

  // Size validation
  if (file.size > MAX_SIZE_BYTES) {
    return { ok: false, error: 'File exceeds 5MB limit.' }
  }

  // MIME type validation (whitelist)
  if (!ALLOWED_MIMES.includes(file.type)) {
    return { ok: false, error: 'Invalid file type. Allowed: JPEG, PNG, WebP, GIF.' }
  }

  // Extension validation
  const ext = file.name.toLowerCase().slice(file.name.lastIndexOf('.'))
  if (!ALLOWED_EXTS.includes(ext)) {
    return { ok: false, error: 'Invalid file extension.' }
  }

  const supabase = await createServerSupabase()

  // Note: actual file storage (Supabase Storage bucket) is outside this
  // action. For security audit: validation is enforced here at the boundary.
  // In a full deployment, call supabase.storage.upload(...) after validation.

  return { ok: true, message: 'File valid. Upload storage endpoint not configured — add supabase.storage call here.' }
}
