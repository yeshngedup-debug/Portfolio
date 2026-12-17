# Yeshey Ngedup, portfolio

Next.js site. To change text, links, skills or projects, edit `src/content.ts`.

```bash
npm install
npm run dev      # http://localhost:3000
npm run verify   # typecheck, lint, build and browser tests (needs Google Chrome)
```

## Add a project

Add an entry to `projects` in `src/content.ts`. Put its screenshot in `public/images/` and set `image`. A project without a screenshot needs a cover in `src/components/project-art.tsx`.

## Radar

Stories come from the public Hacker News search (no key needed) and refresh every hour. Change the topics and search words at the top of `src/lib/news.ts`. If the service cannot be reached, the live site keeps the last stories it had.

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
