// First import on purpose: registers the `next/cache` mock before the readers load.
import { cacheDirectives } from '../helpers/mock-next-cache'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { Tables } from '../../src/lib/supabase/database.types'

/**
 * The readers against a recorded fake of supabase-js.
 *
 * What is asserted is the *query each reader sends* (table, filters, order)
 * and what it does with the answer (mapping, empty results, errors). Whether
 * the database enforces visibility is RLS's job, covered for real in
 * `tests/integration/rls.test.ts`.
 */

type Call = [method: string, ...args: unknown[]]
type Result = { data: unknown; error: { message: string; code: string } | null }

/** Results keyed by table, consumed in order; and every chain that was built. */
const responses = new Map<string, Result[]>()
const chains: Array<{ client: 'public' | 'server'; table: string; calls: Call[] }> = []

function fakeClient(client: 'public' | 'server') {
  return {
    from(table: string) {
      const chain = { client, table, calls: [] as Call[] }
      chains.push(chain)
      const builder: Record<string, unknown> = {}
      for (const method of ['select', 'eq', 'not', 'order', 'limit']) {
        builder[method] = (...args: unknown[]) => {
          chain.calls.push([method, ...args])
          return builder
        }
      }
      builder.then = (resolve: (r: Result) => unknown, reject: (e: unknown) => unknown) => {
        const next = responses.get(table)?.shift()
        if (!next) return Promise.reject(new Error(`no fake response queued for ${table}`)).then(resolve, reject)
        return Promise.resolve(next).then(resolve, reject)
      }
      return builder
    },
  }
}

vi.mock('../../src/lib/supabase/public', () => ({ createPublicClient: () => fakeClient('public') }))
vi.mock('../../src/lib/supabase/server', () => ({
  createServerSupabase: async () => fakeClient('server'),
}))

const { getAllProjects, getProjectBySlug, getPublishedProjects, getSitemapProjects } = await import(
  '../../src/server/content/projects'
)
const { getVisibleServices } = await import('../../src/server/content/services')
const { getSiteSettings } = await import('../../src/server/content/settings')
const { getSkillGroups } = await import('../../src/server/content/skills')
const { getVisibleSocialLinks } = await import('../../src/server/content/socials')

const queue = (table: string, ...results: Result[]) =>
  responses.set(table, [...(responses.get(table) ?? []), ...results])
const ok = (data: unknown): Result => ({ data, error: null })

const TS = { created_at: '2026-01-01T00:00:00+00:00', updated_at: '2026-01-02T00:00:00+00:00' }

const projectRow = (overrides: Partial<Tables<'projects'>> = {}): Tables<'projects'> => ({
  id: 'p1',
  slug: 'p1',
  title: 'P1',
  category: 'Web Platform',
  year: 2025,
  tag: 'Development',
  status: 'live',
  summary: 'Summary',
  body: '',
  cover_image_id: null,
  gallery_image_ids: [],
  stack: ['Go'],
  links: [{ label: 'Live', url: 'https://example.com' }],
  featured: false,
  sort_order: 1,
  published_at: '2025-01-01T00:00:00+00:00',
  seo_title: null,
  seo_description: null,
  og_image_id: null,
  ...TS,
  ...overrides,
})

const settingsRow: Tables<'site_settings'> = {
  id: 'main',
  site_title: 'Site',
  seo_description: 'SEO',
  hero_name: 'NAME',
  hero_role_lines: ['One line'],
  hero_bio: 'Bio',
  hero_cta_label: 'CONTACT',
  availability_label: 'Available',
  availability_href: null,
  services_eyebrow: null,
  services_heading: 'What I Do /',
  works_eyebrow: null,
  works_heading: 'Works',
  skills_eyebrow: null,
  skills_heading: 'Skills',
  about_eyebrow: null,
  about_heading: 'About',
  about_blocks: [{ type: 'paragraph', text: 'Hello' }],
  philosophy_quote: 'Quote',
  contact_eyebrow: null,
  contact_heading: 'Contact',
  contact_subheading: null,
  closer_heading: 'Closer',
  og_image_id: null,
  local_time_zone: 'Asia/Thimphu',
  footer_note: null,
  ...TS,
}

beforeEach(() => {
  responses.clear()
  chains.length = 0
  cacheDirectives.tags.length = 0
  cacheDirectives.lives.length = 0
})

describe('projects', () => {
  it('public list: published only, in card order, mapped to camelCase', async () => {
    queue('projects', ok([projectRow()]))

    const [project] = await getPublishedProjects()

    expect(chains).toEqual([
      {
        client: 'public',
        table: 'projects',
        calls: [
          ['select', '*'],
          ['not', 'published_at', 'is', null],
          ['order', 'sort_order', { ascending: true }],
        ],
      },
    ])
    expect(project).toMatchObject({
      sortOrder: 1,
      stack: ['Go'],
      links: [{ label: 'Live', url: 'https://example.com' }],
    })
    expect(project?.publishedAt).toEqual(new Date('2025-01-01T00:00:00Z'))
    expect(project?.createdAt).toBeInstanceOf(Date)
  })

  it('by slug: published only, and null for an unknown or draft slug', async () => {
    queue('projects', ok([projectRow()]), ok([]))

    expect((await getProjectBySlug('p1'))?.slug).toBe('p1')
    expect(await getProjectBySlug('draft')).toBeNull()
    expect(chains[0]?.calls).toEqual([
      ['select', '*'],
      ['eq', 'slug', 'p1'],
      ['not', 'published_at', 'is', null],
      ['limit', 1],
    ])
  })

  it('admin list: uses the signed-in client and does not filter drafts', async () => {
    queue('projects', ok([projectRow(), projectRow({ id: 'd', published_at: null })]))

    const rows = await getAllProjects()

    expect(rows.map((r) => r.publishedAt)).toEqual([new Date('2025-01-01T00:00:00Z'), null])
    expect(chains[0]?.client).toBe('server')
    expect(chains[0]?.calls).toEqual([
      ['select', '*'],
      ['order', 'sort_order', { ascending: true }],
    ])
  })

  it('sitemap: published only', async () => {
    queue('projects', ok([]))
    await getSitemapProjects()
    expect(chains[0]?.calls).toContainEqual(['not', 'published_at', 'is', null])
  })

  it('rejects malformed JSON instead of rendering garbage', async () => {
    queue('projects', ok([projectRow({ links: [{ label: 1 }] })]))
    await expect(getPublishedProjects()).rejects.toThrow(/Malformed JSON in projects.links/)
  })
})

describe('errors', () => {
  it('surface as thrown errors, never as empty sections', async () => {
    queue('services', { data: null, error: { message: 'permission denied', code: '42501' } })
    await expect(getVisibleServices()).rejects.toThrow(
      'getVisibleServices failed: permission denied (42501)',
    )
  })
})

describe('services and socials', () => {
  it('services: visible only, in card order', async () => {
    queue('services', ok([]))
    await getVisibleServices()
    expect(chains[0]?.calls).toEqual([
      ['select', '*'],
      ['eq', 'visible', true],
      ['order', 'sort_order', { ascending: true }],
    ])
  })

  it('social links: visible only, in display order', async () => {
    queue('social_links', ok([]))
    await getVisibleSocialLinks()
    expect(chains[0]?.calls).toEqual([
      ['select', '*'],
      ['eq', 'visible', true],
      ['order', 'sort_order', { ascending: true }],
    ])
  })
})

describe('skill groups', () => {
  it('nests skills under their group and keeps empty groups', async () => {
    queue(
      'skill_groups',
      ok([
        { id: 'a', title: 'A', sort_order: 1, ...TS },
        { id: 'b', title: 'B', sort_order: 2, ...TS },
      ]),
    )
    queue(
      'skills',
      ok([
        { id: 's1', group_id: 'a', name: 'Go', sort_order: 1, ...TS },
        { id: 's2', group_id: 'a', name: 'SQL', sort_order: 2, ...TS },
      ]),
    )

    const groups = await getSkillGroups()

    expect(groups.map((g) => [g.title, g.skills.map((s) => s.name)])).toEqual([
      ['A', ['Go', 'SQL']],
      ['B', []],
    ])
  })
})

describe('site settings', () => {
  it('returns the single row, mapped', async () => {
    queue('site_settings', ok([settingsRow]))
    const settings = await getSiteSettings()
    expect(settings).toMatchObject({
      heroName: 'NAME',
      heroRoleLines: ['One line'],
      aboutBlocks: [{ type: 'paragraph', text: 'Hello' }],
      localTimeZone: 'Asia/Thimphu',
    })
  })

  it('throws rather than inventing a default when the row is missing', async () => {
    queue('site_settings', ok([]))
    await expect(getSiteSettings()).rejects.toThrow(/site_settings is empty/)
  })
})

describe('cache directives', () => {
  it('public readers declare their tag and lifetime; the admin read is uncached', async () => {
    queue('projects', ok([]), ok([]))
    queue('services', ok([]))
    queue('social_links', ok([]))

    await getPublishedProjects()
    await getVisibleServices()
    await getVisibleSocialLinks()
    expect(cacheDirectives.tags).toEqual(['projects', 'services', 'socials'])
    expect(cacheDirectives.lives).toEqual(['hours', 'hours', 'hours'])

    cacheDirectives.tags.length = 0
    await getAllProjects()
    expect(cacheDirectives.tags).toEqual([])
  })
})
