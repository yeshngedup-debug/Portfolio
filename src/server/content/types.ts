import { z } from 'zod'
import type { Tables } from '@/lib/supabase/database.types'

/*
 * The app's content types (camelCase, real `Date`s, typed JSON) and the
 * mappers from Supabase rows (snake_case, ISO strings, untyped `Json`).
 *
 * The JSON columns are parsed with zod rather than cast: they are editable from
 * the CMS and the dashboard, so a malformed value should fail loudly at the
 * read instead of rendering `undefined` deep inside a component.
 */

const stringArray = z.array(z.string())

export const aboutBlockSchema = z.object({
  /** A paragraph of copy, or a subheading nested between paragraphs. */
  type: z.enum(['paragraph', 'subheading']),
  text: z.string(),
})
export type AboutBlock = z.infer<typeof aboutBlockSchema>

/** An outbound link on a project detail page (e.g. live site, repo). */
export const projectLinkSchema = z.object({ label: z.string(), url: z.string() })
export type ProjectLink = z.infer<typeof projectLinkSchema>

const projectStatusSchema = z.enum(['live', 'coming_soon'])

function parseJson<T>(schema: z.ZodType<T>, value: unknown, column: string): T {
  const result = schema.safeParse(value)
  if (!result.success) {
    throw new Error(`Malformed JSON in ${column}: ${result.error.message}`)
  }
  return result.data
}

const toDate = (value: string): Date => new Date(value)
const toDateOrNull = (value: string | null): Date | null => (value === null ? null : new Date(value))

export interface SiteSettings {
  id: string
  siteTitle: string
  seoDescription: string
  heroName: string
  /** One entry per rendered line; the original site has exactly one. */
  heroRoleLines: string[]
  heroBio: string
  heroCtaLabel: string
  availabilityLabel: string
  availabilityHref: string | null
  servicesEyebrow: string | null
  servicesHeading: string
  worksEyebrow: string | null
  worksHeading: string
  skillsEyebrow: string | null
  skillsHeading: string
  aboutEyebrow: string | null
  aboutHeading: string
  aboutBlocks: AboutBlock[]
  philosophyQuote: string
  contactEyebrow: string | null
  contactHeading: string
  contactSubheading: string | null
  /** "Let's Make It Happen" — the panel before #Contact, not contactHeading. */
  closerHeading: string
  ogImageId: string | null
  localTimeZone: string
  footerNote: string | null
  createdAt: Date
  updatedAt: Date
}

export function toSiteSettings(row: Tables<'site_settings'>): SiteSettings {
  return {
    id: row.id,
    siteTitle: row.site_title,
    seoDescription: row.seo_description,
    heroName: row.hero_name,
    heroRoleLines: parseJson(stringArray, row.hero_role_lines, 'site_settings.hero_role_lines'),
    heroBio: row.hero_bio,
    heroCtaLabel: row.hero_cta_label,
    availabilityLabel: row.availability_label,
    availabilityHref: row.availability_href,
    servicesEyebrow: row.services_eyebrow,
    servicesHeading: row.services_heading,
    worksEyebrow: row.works_eyebrow,
    worksHeading: row.works_heading,
    skillsEyebrow: row.skills_eyebrow,
    skillsHeading: row.skills_heading,
    aboutEyebrow: row.about_eyebrow,
    aboutHeading: row.about_heading,
    aboutBlocks: parseJson(z.array(aboutBlockSchema), row.about_blocks, 'site_settings.about_blocks'),
    philosophyQuote: row.philosophy_quote,
    contactEyebrow: row.contact_eyebrow,
    contactHeading: row.contact_heading,
    contactSubheading: row.contact_subheading,
    closerHeading: row.closer_heading,
    ogImageId: row.og_image_id,
    localTimeZone: row.local_time_zone,
    footerNote: row.footer_note,
    createdAt: toDate(row.created_at),
    updatedAt: toDate(row.updated_at),
  }
}

export interface Service {
  id: string
  /** Card index label, e.g. `01`. */
  indexLabel: string
  title: string
  description: string
  /** Each entry is one rendered, comma-separated tag group. */
  tags: string[]
  imageId: string | null
  sortOrder: number
  visible: boolean
  createdAt: Date
  updatedAt: Date
}

export function toService(row: Tables<'services'>): Service {
  return {
    id: row.id,
    indexLabel: row.index_label,
    title: row.title,
    description: row.description,
    tags: parseJson(stringArray, row.tags, 'services.tags'),
    imageId: row.image_id,
    sortOrder: row.sort_order,
    visible: row.visible,
    createdAt: toDate(row.created_at),
    updatedAt: toDate(row.updated_at),
  }
}

export interface Project {
  id: string
  slug: string
  title: string
  /** The small mono label above the title ("Web Platform" / "Coming Soon"). */
  category: string
  year: number
  /** The pill beside the year ("Development"). */
  tag: string
  /** Editorial state only — visibility is `publishedAt` alone. */
  status: z.infer<typeof projectStatusSchema>
  summary: string
  /** Markdown, rendered with raw HTML disabled. */
  body: string
  coverImageId: string | null
  galleryImageIds: string[]
  stack: string[]
  links: ProjectLink[]
  featured: boolean
  sortOrder: number
  /** null = draft. The only visibility control. */
  publishedAt: Date | null
  seoTitle: string | null
  seoDescription: string | null
  ogImageId: string | null
  createdAt: Date
  updatedAt: Date
}

export function toProject(row: Tables<'projects'>): Project {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    category: row.category,
    year: row.year,
    tag: row.tag,
    status: parseJson(projectStatusSchema, row.status, 'projects.status'),
    summary: row.summary,
    body: row.body,
    coverImageId: row.cover_image_id,
    galleryImageIds: parseJson(stringArray, row.gallery_image_ids, 'projects.gallery_image_ids'),
    stack: parseJson(stringArray, row.stack, 'projects.stack'),
    links: parseJson(z.array(projectLinkSchema), row.links, 'projects.links'),
    featured: row.featured,
    sortOrder: row.sort_order,
    publishedAt: toDateOrNull(row.published_at),
    seoTitle: row.seo_title,
    seoDescription: row.seo_description,
    ogImageId: row.og_image_id,
    createdAt: toDate(row.created_at),
    updatedAt: toDate(row.updated_at),
  }
}

export interface Skill {
  id: string
  groupId: string
  name: string
  sortOrder: number
  createdAt: Date
  updatedAt: Date
}

export function toSkill(row: Tables<'skills'>): Skill {
  return {
    id: row.id,
    groupId: row.group_id,
    name: row.name,
    sortOrder: row.sort_order,
    createdAt: toDate(row.created_at),
    updatedAt: toDate(row.updated_at),
  }
}

/** A group plus its nested skills — the shape the Skills section renders. */
export interface SkillGroup {
  id: string
  title: string
  sortOrder: number
  createdAt: Date
  updatedAt: Date
  skills: Skill[]
}

export function toSkillGroup(row: Tables<'skill_groups'>, skills: Skill[]): SkillGroup {
  return {
    id: row.id,
    title: row.title,
    sortOrder: row.sort_order,
    createdAt: toDate(row.created_at),
    updatedAt: toDate(row.updated_at),
    skills,
  }
}

export interface SocialLink {
  id: string
  platform: string
  label: string
  url: string
  iconKey: string
  sortOrder: number
  visible: boolean
  createdAt: Date
  updatedAt: Date
}

export function toSocialLink(row: Tables<'social_links'>): SocialLink {
  return {
    id: row.id,
    platform: row.platform,
    label: row.label,
    url: row.url,
    iconKey: row.icon_key,
    sortOrder: row.sort_order,
    visible: row.visible,
    createdAt: toDate(row.created_at),
    updatedAt: toDate(row.updated_at),
  }
}
