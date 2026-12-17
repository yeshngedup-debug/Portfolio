'use server'

import { headers } from 'next/headers'
import nodemailer from 'nodemailer'
import { z } from 'zod'
import { person } from '@/content'

const messageSchema = z.object({
  name: z.string().trim().min(1, 'Please enter your name.').max(100, 'Please use a shorter name.'),
  email: z.string().trim().email('Please enter a valid email address.').max(200),
  message: z.string().trim().min(1, 'Please enter your message.').max(2000, 'Please keep it under 2,000 characters.'),
})

type Message = z.infer<typeof messageSchema>
export type ContactState = {
  ok: boolean
  error?: string
  fieldErrors?: Partial<Record<keyof Message, string[]>>
  values?: Message
}

// One message a minute per visitor. In memory on purpose: it stops a simple
// script, and resets whenever the serverless function restarts.
const THROTTLE_MS = 60_000
const lastSent = new Map<string, number>()

async function clientIp() {
  const h = await headers()
  return h.get('x-forwarded-for')?.split(',')[0]?.trim() ?? h.get('x-real-ip') ?? 'unknown'
}

/** Saves to the contact_messages table. Row Level Security only lets visitors insert. */
async function saveMessage(message: Message): Promise<boolean> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  if (!url || !key) return false
  try {
    const response = await fetch(`${url}/rest/v1/contact_messages`, {
      method: 'POST',
      headers: { apikey: key, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify(message),
      signal: AbortSignal.timeout(8000),
    })
    if (!response.ok) console.error('[contact] saving failed with status', response.status)
    return response.ok
  } catch (error) {
    console.error('[contact] saving failed', error)
    return false
  }
}

async function emailMessage({ name, email, message }: Message): Promise<boolean> {
  const user = process.env.GMAIL_USER
  const pass = process.env.GMAIL_APP_PASSWORD
  if (!user || !pass) return false
  try {
    await nodemailer.createTransport({ service: 'gmail', auth: { user, pass } }).sendMail({
      from: user,
      to: process.env.CONTACT_TO_EMAIL ?? user,
      replyTo: email,
      subject: `Portfolio contact from ${name.replace(/\s+/g, ' ')}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    })
    return true
  } catch (error) {
    console.error('[contact] email failed', error)
    return false
  }
}

export async function sendMessage(_previous: ContactState, form: FormData): Promise<ContactState> {
  // Honeypot: people never see this field, bots fill it in.
  if (String(form.get('website') ?? '')) return { ok: true }

  const values = {
    name: String(form.get('name') ?? ''),
    email: String(form.get('email') ?? ''),
    message: String(form.get('message') ?? ''),
  }
  const parsed = messageSchema.safeParse(values)
  if (!parsed.success) return { ok: false, values, fieldErrors: z.flattenError(parsed.error).fieldErrors }

  const ip = await clientIp()
  const now = Date.now()
  for (const [key, time] of lastSent) if (now - time >= THROTTLE_MS) lastSent.delete(key)
  if (lastSent.has(ip)) {
    return { ok: false, values, error: 'Please wait a minute before sending another message.' }
  }
  // Claim the slot before waiting on delivery, so parallel requests cannot all get through.
  lastSent.set(ip, now)

  const delivered = await Promise.all([saveMessage(parsed.data), emailMessage(parsed.data)])
  if (!delivered.some(Boolean)) {
    lastSent.delete(ip)
    return { ok: false, values, error: `Your message could not be sent. Please email ${person.email} instead.` }
  }
  return { ok: true }
}
