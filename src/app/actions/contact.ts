'use server'

import { headers } from 'next/headers'
import nodemailer from 'nodemailer'
import { z } from 'zod'
import { createPublicClient } from '@/lib/supabase/public'

const messageSchema = z.object({
  name: z.string().trim().min(1, 'Please enter your name.').max(100),
  email: z.string().trim().email('Please enter a valid email.').max(200),
  message: z.string().trim().min(1, 'Please enter your message.').max(2000),
})

export type ContactState = { ok: boolean; error?: string; fieldErrors?: Record<string, string[]> }

// Naive per-IP throttle: one message per minute per source. In-memory on
// purpose — enough to stop a script, no infra to run. Resets on cold start
// (Vercel serverless restarts frequently, so this bounds burst abuse within
// a single function instance, not globally). The honeypot still works, and
// RLS enforces status='new' on every insert.
// TODO: upgrade to a durable store (Upstash Redis or a Supabase rate-limit
// table) when abuse becomes a real problem.
const lastSent = new Map<string, number>()
const THROTTLE_MS = 60_000

async function clientIp(): Promise<string> {
  const h = await headers()
  // Vercel's proxy sets x-forwarded-for; other platforms may use
  // x-real-ip or x-client-ip. The 'unknown' fallback buckets local
  // dev traffic together — acceptable for a single-admin CMS.
  return (
    h.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    h.get('x-real-ip') ??
    'unknown'
  )
}

export async function sendContactMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: bots fill every field; humans never see this one.
  if (String(formData.get('hp') ?? '')) return { ok: true }

  const ip = await clientIp()
  const last = lastSent.get(ip) ?? 0
  if (Date.now() - last < THROTTLE_MS) {
    return { ok: false, error: 'Please wait a minute before sending another message.' }
  }

  const parsed = messageSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
  })
  if (!parsed.success) {
    return { ok: false, fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]> }
  }

  const supabase = createPublicClient()
  const { error } = await supabase.from('contact_messages').insert({
    name: parsed.data.name,
    email: parsed.data.email,
    message: parsed.data.message,
  })
  if (error) {
    console.error('[contact] insert failed', error)
    return { ok: false, error: 'Could not send your message. Please try again later.' }
  }
  lastSent.set(ip, Date.now())

  // Email is best-effort: the message is already safely in the inbox, so a
  // Gmail outage must not surface as a failed submission.
  try {
    const user = process.env.GMAIL_USER
    const pass = process.env.GMAIL_APP_PASSWORD
    const to = process.env.CONTACT_TO_EMAIL ?? user
    if (user && pass) {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: { user, pass },
      })
      await transporter.sendMail({
        from: user,
        to,
        replyTo: parsed.data.email,
        subject: `Portfolio contact from ${parsed.data.name}`,
        text: `Name: ${parsed.data.name}\nEmail: ${parsed.data.email}\n\n${parsed.data.message}`,
      })
    } else {
      console.warn('[contact] GMAIL_USER/GMAIL_APP_PASSWORD not set; skipping email copy')
    }
  } catch (emailError) {
    console.error('[contact] Gmail delivery failed', emailError)
  }

  return { ok: true }
}
