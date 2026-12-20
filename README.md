# Yeshey Ngedup, portfolio

Next.js site. To change text, links, skills or projects, edit `src/content.ts`.

```bash
npm install
npm run dev      # http://localhost:3000
npm run verify   # typecheck, lint, build and browser tests (needs Google Chrome)
```

## Add a project

Add an entry to `projects` in `src/content.ts`. Put its screenshot in `public/images/` and set `image`. A project without a screenshot is shown as text. For the picture that scrolls, join full screens of the site into one tall image, 1200 pixels wide, and set `walk` with its size.

## Add a certificate or competition

Put the photos in `public/images/awards/`, then add an entry to `certificates` or `competitions` in `src/content.ts`:

```ts
{
  title: 'Name of the competition',
  by: 'Who ran it',
  year: 2025,
  result: 'First place',   // competitions only
  prize: 'Nu. 0',          // competitions only
  photos: [
    { src: '/images/awards/certificate.jpg', alt: 'What the photo shows', label: 'Certificate' },
    { src: '/images/awards/prize.jpg', alt: 'What the photo shows', label: 'Cash prize' },
  ],
}
```

The site is public, so cover ID numbers, home addresses and bank details in photos first.

## Add a collaboration

Add an entry to `collaborations` in `src/content.ts`. Only `event` and `people` are required; anything else left out is not shown. A photo goes in `public/images/collaborations/`.

```ts
{
  event: 'Name of the event',
  group: 'Name of your group',
  people: ['First person (leader)', 'Second person'],  // without you
  result: 'Third of 24 teams',  // printed on the back of its shirt
  role: 'What you did',
  place: 'Where it was',
  when: 'April 2026',
  summary: 'One sentence about what you made.',
  photo: { src: '/images/collaborations/event.jpg', alt: 'What the photo shows' },
  href: 'https://example.com',
}
```

The site is public, so ask people before adding their names or photos.

## Contact form

Messages are saved to Supabase, emailed through Gmail, or both, depending on which of these are set (in `.env.local`, or in the Vercel project settings):

| Variable | Used for |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Saving to the `contact_messages` table |
| `GMAIL_USER`, `GMAIL_APP_PASSWORD` | Sending an email copy |
| `CONTACT_TO_EMAIL` | Where the copy goes (default: `GMAIL_USER`) |

With none set, the form shows your email address instead.

## Design

See `DESIGN.md`. The map dots come from Natural Earth (public domain).
