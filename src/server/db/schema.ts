import type { AnySQLiteColumn } from 'drizzle-orm/sqlite-core'
import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core'

/**
 * JSON payload types for the `text(name, { mode: 'json' })` columns.
 * Exported so the content layer and admin forms read real types
 * (not `unknown`) from `$inferSelect` rows.
 */
export interface AboutBlock {
  /** A paragraph of copy, or a subheading nested between paragraphs. */
  type: 'paragraph' | 'subheading'
  text: string
}

/** An outbound link on a project detail page (e.g. live site, repo). */
export interface ProjectLink {
  label: string
  url: string
}

export const users = sqliteTable('users', {
  id: text('id').primaryKey(),
  email: text('email').notNull().unique(),
  /** argon2id hash — the plaintext password never touches the database. */
  passwordHash: text('password_hash').notNull(),
  role: text('role', { enum: ['owner', 'editor'] }).notNull().default('editor'),
  createdAt: integer('created_at', { mode: 'timestamp_ms' })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
    .notNull()
    .$defaultFn(() => new Date())
    .$onUpdate(() => new Date()),
})

export const sessions = sqliteTable('sessions', {
  id: text('id').primaryKey(),
  userId: text('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  /**
   * sha256 hex of the 32-byte session token — the token itself is never stored.
   * `unique` is load-bearing on the auth hot path: every mutating admin action
   * resolves its session by this column, so an index is required, and a
   * duplicate row would let a revoked session still resolve.
   */
  tokenHash: text('token_hash').notNull().unique(),
  expiresAt: integer('expires_at', { mode: 'timestamp_ms' }).notNull(),
  userAgent: text('user_agent'),
  ip: text('ip'),
  createdAt: integer('created_at', { mode: 'timestamp_ms' })
    .notNull()
    .$defaultFn(() => new Date()),
})

/**
 * Singleton row (`id = 'main'`) holding every section's copy.
 *
 * Spec §4 scopes this table to "all section copy: hero, section
 * eyebrows/headings, `aboutBlocks` JSON, philosophy quote, contact copy,
 * SEO, `localTimeZone`, footer note", so the eyebrow columns, the contact
 * subheading and `footerNote` are required even though no task names them
 * individually: `plan:761`'s `Section` takes `eyebrow?`/`intro?` and
 * renders them.
 *
 * Those seven columns are **nullable on purpose**. The live page carries no
 * eyebrow markup at all (`eyebrow` occurs 0 times in `public/index.html`),
 * no `subheading`, and no copyright or `©` string — the footer renders only
 * "Local time" and a "Loading..." clock placeholder. `plan:358` requires
 * every seeded string to be present in `public/index.html`, so making these
 * `notNull()` would force the seed to invent copy and fail its own
 * transcription guard. Nullable keeps the spec's columns while letting the
 * faithful rebuild seed `null` for copy the original site does not have.
 *
 * `skillsHeading` exists even though the live `<h2>Skills</h2>` carries no
 * `id`. Absent an anchor is not evidence that the copy is not section-level:
 * it is the page's only `<h2>`, structurally the sibling of the four id'd
 * headings, whereas the skill-group titles are `<h3>` (Languages, Databases,
 * Tools & Other). `Section`'s `heading?` is optional, so Task 15 may pass it
 * or omit it.
 *
 * There is deliberately no `heroImageId`: the hero background is CSS
 * (`plan:736` — `linear-gradient(...)` over `/assets/images/homepage.webp`),
 * so nothing reads an image reference from settings.
 */
export const siteSettings = sqliteTable('site_settings', {
  id: text('id').primaryKey(),
  siteTitle: text('site_title').notNull(),
  seoDescription: text('seo_description').notNull(),
  heroName: text('hero_name').notNull(),
  /**
   * The line the hero stacks above the bio. A JSON array, not a single
   * column, so a multi-line variant needs no migration.
   *
   * It is **one** line, not three. The live hero renders all 16 words
   * ("Computer Science student focused on backend architecture, database
   * design, and 2D asset creation & animation.") as sibling
   * `<span class="inline-block pr-2">` elements inside a *single* `<div>`:
   * zero `<br>` elements and no per-line wrapper anywhere in the region.
   * An earlier revision of this comment claimed three lines; that was
   * asserted from the plan and is contradicted by the markup.
   */
  heroRoleLines: text('hero_role_lines', { mode: 'json' }).$type<string[]>().notNull(),
  heroBio: text('hero_bio').notNull(),
  heroCtaLabel: text('hero_cta_label').notNull(),
  availabilityLabel: text('availability_label').notNull(),
  /**
   * Display string shown beside the availability badge, e.g. `"Feb '26"`.
   * Nullable, and deliberately so: the plan seeds a *label*, not a URL, so
   * `notNull()` would assert a link destination that does not exist. `plan:726`
   * names this field as a Hero input, and the Hero E2E at `plan:730` asserts the
   * badge's rendered text. Whoever resolves the real destination owns the
   * follow-up — it must not be silently dropped.
   */
  availabilityHref: text('availability_href'),
  servicesEyebrow: text('services_eyebrow'),
  servicesHeading: text('services_heading').notNull(),
  worksEyebrow: text('works_eyebrow'),
  worksHeading: text('works_heading').notNull(),
  skillsEyebrow: text('skills_eyebrow'),
  skillsHeading: text('skills_heading').notNull(),
  aboutEyebrow: text('about_eyebrow'),
  aboutHeading: text('about_heading').notNull(),
  aboutBlocks: text('about_blocks', { mode: 'json' }).$type<AboutBlock[]>().notNull(),
  philosophyQuote: text('philosophy_quote').notNull(),
  contactEyebrow: text('contact_eyebrow'),
  contactHeading: text('contact_heading').notNull(),
  contactSubheading: text('contact_subheading'),
  /**
   * Display heading of the closing panel that sits immediately *before*
   * `#Contact` — "Let's Make It Happen" on the live page.
   *
   * It is deliberately not `contactHeading`. Measured from
   * `public/index.html`: this `<h2>` sits at offset ~102672 with **no**
   * `id`, classes `max-w-[10ch] text-center uppercase`, and renders as four
   * `pr-2` word spans ("Let's", "Make", "It", "Happen"). It belongs to the
   * unnamed section spanning ~64188–104450, which ends where
   * `<section id="Contact">` opens at ~104450. `contactHeading` holds "Have
   * a project in mind?", the `h2#contact-heading` that
   * `aria-labelledby="contact-heading"` on `#Contact` actually points at.
   *
   * `notNull()` because the live page renders it, like the other five
   * headings. Task 12 renders it on the closing panel.
   */
  closerHeading: text('closer_heading').notNull(),
  // `media` is declared ~160 lines below. Safe: drizzle resolves the
  // `references()` callback lazily, so this is not a TDZ read.
  ogImageId: text('og_image_id').references(() => media.id, {
    onDelete: 'restrict',
  }),
  localTimeZone: text('local_time_zone').notNull(),
  footerNote: text('footer_note'),
  createdAt: integer('created_at', { mode: 'timestamp_ms' })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
    .notNull()
    .$defaultFn(() => new Date())
    .$onUpdate(() => new Date()),
})

export const services = sqliteTable('services', {
  id: text('id').primaryKey(),
  /** Card index label, e.g. `01` / `02` / `03`. */
  indexLabel: text('index_label').notNull(),
  title: text('title').notNull(),
  description: text('description').notNull(),
  tags: text('tags', { mode: 'json' }).$type<string[]>().notNull(),
  imageId: text('image_id').references(() => media.id, { onDelete: 'restrict' }),
  sortOrder: integer('sort_order').notNull(),
  visible: integer('visible', { mode: 'boolean' }).notNull().default(true),
  createdAt: integer('created_at', { mode: 'timestamp_ms' })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
    .notNull()
    .$defaultFn(() => new Date())
    .$onUpdate(() => new Date()),
})

export const projects = sqliteTable('projects', {
  id: text('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  title: text('title').notNull(),
  category: text('category').notNull(),
  year: integer('year').notNull(),
  /**
   * Pill rendered beside the year on the project card — "Development" on
   * all five live cards.
   *
   * Per-project rather than a UI constant so the owner can vary it from
   * the CMS. It occupies its own `<span class="tag">` slot, distinct from
   * `category` (the small mono label above the title, which reads "Web
   * Platform" or "Coming Soon") and from the year.
   */
  tag: text('tag').notNull(),
  /**
   * Editorial state, NOT visibility and NOT the card's badge text.
   *
   * An earlier revision of this comment claimed `live` renders the year
   * while `coming_soon` renders a "Coming Soon" pill. The markup refutes
   * it: every card renders the year unconditionally, and "Coming Soon"
   * appears in `category`'s slot, not in a status-derived slot. So neither
   * the year nor the label is derived from `status` — it is recorded
   * editorial state only. Visibility is controlled exclusively by
   * `publishedAt`.
   */
  status: text('status', { enum: ['live', 'coming_soon'] })
    .notNull()
    .default('live'),
  summary: text('summary').notNull(),
  /** Markdown body, rendered with raw HTML disabled. */
  body: text('body').notNull(),
  coverImageId: text('cover_image_id').references(() => media.id, {
    onDelete: 'restrict',
  }),
  galleryImageIds: text('gallery_image_ids', { mode: 'json' })
    .$type<string[]>()
    .notNull()
    .$defaultFn(() => []),
  stack: text('stack', { mode: 'json' })
    .$type<string[]>()
    .notNull()
    .$defaultFn(() => []),
  links: text('links', { mode: 'json' })
    .$type<ProjectLink[]>()
    .notNull()
    .$defaultFn(() => []),
  featured: integer('featured', { mode: 'boolean' }).notNull().default(false),
  sortOrder: integer('sort_order').notNull(),
  /**
   * The ONLY visibility control: null = draft (previewable via
   * `?preview=1`), non-null = published. Independent of `status`.
   */
  publishedAt: integer('published_at', { mode: 'timestamp_ms' }),
  /** Per-project SEO overrides; null falls back to siteSettings. */
  seoTitle: text('seo_title'),
  seoDescription: text('seo_description'),
  ogImageId: text('og_image_id').references(() => media.id, {
    onDelete: 'restrict',
  }),
  createdAt: integer('created_at', { mode: 'timestamp_ms' })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
    .notNull()
    .$defaultFn(() => new Date())
    .$onUpdate(() => new Date()),
})

export const skillGroups = sqliteTable('skill_groups', {
  id: text('id').primaryKey(),
  /** Group heading, e.g. "Languages" / "Databases" / "Tools & Other". */
  title: text('title').notNull(),
  sortOrder: integer('sort_order').notNull(),
  createdAt: integer('created_at', { mode: 'timestamp_ms' })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
    .notNull()
    .$defaultFn(() => new Date())
    .$onUpdate(() => new Date()),
})

export const skills = sqliteTable('skills', {
  id: text('id').primaryKey(),
  /** Deleting a group deletes its skills. */
  groupId: text('group_id')
    .notNull()
    .references(() => skillGroups.id, { onDelete: 'cascade' }),
  name: text('name').notNull(),
  sortOrder: integer('sort_order').notNull(),
  createdAt: integer('created_at', { mode: 'timestamp_ms' })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
    .notNull()
    .$defaultFn(() => new Date())
    .$onUpdate(() => new Date()),
})

export const socialLinks = sqliteTable('social_links', {
  id: text('id').primaryKey(),
  platform: text('platform').notNull(),
  label: text('label').notNull(),
  url: text('url').notNull(),
  iconKey: text('icon_key').notNull(),
  sortOrder: integer('sort_order').notNull(),
  visible: integer('visible', { mode: 'boolean' }).notNull().default(true),
  createdAt: integer('created_at', { mode: 'timestamp_ms' })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
    .notNull()
    .$defaultFn(() => new Date())
    .$onUpdate(() => new Date()),
})

/**
 * R2 media library. One row per stored object: the original upload
 * plus one row per generated variant, variants linked through
 * `parentId` (null on the original, set on each variant).
 */
export const media = sqliteTable('media', {
  id: text('id').primaryKey(),
  /** R2 object key — unique per stored object. */
  key: text('key').notNull().unique(),
  url: text('url').notNull(),
  mime: text('mime').notNull(),
  width: integer('width').notNull(),
  height: integer('height').notNull(),
  /** File size in bytes. */
  bytes: integer('bytes').notNull(),
  alt: text('alt').notNull(),
  blurDataUrl: text('blur_data_url').notNull(),
  /**
   * Self-reference: null on a parent asset, the parent's id on each
   * generated variant. Per spec §4 this FK cascades — deleting a
   * parent asset removes its variants. It can never cascade away
   * the parent itself: the FK lives on the variant row, so only
   * the variants are cascade-deleted. Orphaned variant rows from
   * partial uploads (§9) are swept, since SQLite FKs are
   * unenforced unless the client opts in.
   */
  parentId: text('parent_id').references((): AnySQLiteColumn => media.id, {
    onDelete: 'cascade',
  }),
  uploadedBy: text('uploaded_by')
    .notNull()
    .references(() => users.id),
  createdAt: integer('created_at', { mode: 'timestamp_ms' })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
    .notNull()
    .$defaultFn(() => new Date())
    .$onUpdate(() => new Date()),
})

export const contactMessages = sqliteTable('contact_messages', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull(),
  message: text('message').notNull(),
  status: text('status', { enum: ['new', 'read', 'archived'] })
    .notNull()
    .default('new'),
  readAt: integer('read_at', { mode: 'timestamp_ms' }),
  createdAt: integer('created_at', { mode: 'timestamp_ms' })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
    .notNull()
    .$defaultFn(() => new Date())
    .$onUpdate(() => new Date()),
})

/**
 * Shared throttling store — the login and contact-form limiters
 * both key off `key` (e.g. `login:<email>:<ip>`, `contact:<ip>`)
 * rather than duplicating the implementation.
 */
export const rateLimits = sqliteTable('rate_limits', {
  id: text('id').primaryKey(),
  key: text('key').notNull().unique(),
  count: integer('count').notNull(),
  windowStart: integer('window_start', { mode: 'timestamp_ms' }).notNull(),
})
