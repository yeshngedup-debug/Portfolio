/**
 * Database types for supabase-js, mirroring
 * `supabase/migrations/20261007120000_init_content.sql`.
 *
 * Hand-written in the exact shape `supabase gen types typescript` emits, so it
 * can be replaced wholesale by the generated file once the project is linked:
 *   npx supabase gen types typescript --linked > src/lib/supabase/database.types.ts
 */

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

type Timestamps = { created_at: string; updated_at: string }
type OptionalTimestamps = { created_at?: string; updated_at?: string }

type MediaRow = Timestamps & {
  id: string
  key: string
  url: string
  mime: string
  width: number
  height: number
  bytes: number
  alt: string
  blur_data_url: string
  parent_id: string | null
  uploaded_by: string | null
}

type SiteSettingsRow = Timestamps & {
  id: string
  site_title: string
  seo_description: string
  hero_name: string
  hero_role_lines: Json
  hero_bio: string
  hero_cta_label: string
  availability_label: string
  availability_href: string | null
  services_eyebrow: string | null
  services_heading: string
  works_eyebrow: string | null
  works_heading: string
  skills_eyebrow: string | null
  skills_heading: string
  about_eyebrow: string | null
  about_heading: string
  about_blocks: Json
  philosophy_quote: string
  contact_eyebrow: string | null
  contact_heading: string
  contact_subheading: string | null
  closer_heading: string
  og_image_id: string | null
  local_time_zone: string
  footer_note: string | null
}

type ServiceRow = Timestamps & {
  id: string
  index_label: string
  title: string
  description: string
  tags: Json
  image_id: string | null
  sort_order: number
  visible: boolean
}

type ProjectRow = Timestamps & {
  id: string
  slug: string
  title: string
  category: string
  year: number
  tag: string
  status: string
  summary: string
  body: string
  cover_image_id: string | null
  gallery_image_ids: Json
  stack: Json
  links: Json
  featured: boolean
  sort_order: number
  published_at: string | null
  seo_title: string | null
  seo_description: string | null
  og_image_id: string | null
}

type SkillGroupRow = Timestamps & { id: string; title: string; sort_order: number }

type SkillRow = Timestamps & { id: string; group_id: string; name: string; sort_order: number }

type SocialLinkRow = Timestamps & {
  id: string
  platform: string
  label: string
  url: string
  icon_key: string
  sort_order: number
  visible: boolean
}

type ContactMessageRow = Timestamps & {
  id: string
  name: string
  email: string
  message: string
  status: string
  read_at: string | null
}

type AdminRow = { user_id: string; role: string; created_at: string }

/** Insert shape: columns with a database default become optional. */
type Insertable<Row, Defaulted extends keyof Row> = Omit<Row, Defaulted | keyof Timestamps> &
  Partial<Pick<Row, Defaulted>> &
  OptionalTimestamps

type Table<Row, Defaulted extends keyof Row> = {
  Row: Row
  Insert: Insertable<Row, Defaulted>
  Update: Partial<Row>
  Relationships: []
}

export type Database = {
  public: {
    Tables: {
      admins: Table<AdminRow, 'role' | 'created_at'>
      media: Table<MediaRow, 'id' | 'parent_id' | 'uploaded_by'>
      site_settings: Table<
        SiteSettingsRow,
        | 'id'
        | 'hero_role_lines'
        | 'about_blocks'
        | 'availability_href'
        | 'services_eyebrow'
        | 'works_eyebrow'
        | 'skills_eyebrow'
        | 'about_eyebrow'
        | 'contact_eyebrow'
        | 'contact_subheading'
        | 'og_image_id'
        | 'footer_note'
      >
      services: Table<ServiceRow, 'id' | 'tags' | 'image_id' | 'visible'>
      projects: Table<
        ProjectRow,
        | 'id'
        | 'status'
        | 'body'
        | 'cover_image_id'
        | 'gallery_image_ids'
        | 'stack'
        | 'links'
        | 'featured'
        | 'published_at'
        | 'seo_title'
        | 'seo_description'
        | 'og_image_id'
      >
      skill_groups: Table<SkillGroupRow, 'id'>
      skills: Table<SkillRow, 'id'>
      social_links: Table<SocialLinkRow, 'id' | 'visible'>
      contact_messages: Table<ContactMessageRow, 'id' | 'status' | 'read_at'>
    }
    Views: { [_ in never]: never }
    // is_admin() lives in the unexposed `private` schema (not callable via RPC).
    Functions: { [_ in never]: never }
    Enums: { [_ in never]: never }
    CompositeTypes: { [_ in never]: never }
  }
}

export type TableName = keyof Database['public']['Tables']
export type Tables<T extends TableName> = Database['public']['Tables'][T]['Row']
export type TablesInsert<T extends TableName> = Database['public']['Tables'][T]['Insert']
export type TablesUpdate<T extends TableName> = Database['public']['Tables'][T]['Update']
