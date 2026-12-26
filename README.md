# Sami Automates

Marketing site for Sami Automates (AI agents, chatbots and workflow automation). Next.js 15
App Router. Portfolio content lives in Supabase (Postgres + Storage + Auth) and is managed
through a small admin panel at `/admin`. The contact form and the chat assistant post to
server endpoints that forward to n8n webhooks.

Stack: Next.js 15, React 19, Tailwind CSS 4, zod, Supabase. Package manager: **npm**
(`package-lock.json` is the lockfile; do not use bun/yarn/pnpm).

## Pages

Public pages live in `src/app/(site)` and share one layout (navbar, footer, chat assistant):

| Route | What it is |
|---|---|
| `/` | Home: hero, stats, clients and tools strip, work, reviews, services, process, industries, about, FAQ |
| `/services` | Overview of the six services |
| `/services/[slug]` | One page per service: diagram, what you get, projects, FAQ. Copy in `src/lib/service-pages.ts` and `src/lib/marketing.ts` |
| `/projects`, `/projects/[slug]` | All published projects by category, and one page per project |
| `/blog`, `/blog/[slug]`, `/blog/rss.xml` | Blog index, one page per post, RSS feed. Hidden from the menu and sitemap until a post is published. |
| `/industries`, `/about`, `/contact` | Industries, company page, contact form and booking link |
| `/privacy`, `/terms` | Legal pages. **Have these reviewed before relying on them.** |

Where things are edited:

- **Marketing copy** (services, process steps, industries, FAQ, stats, clients-and-tools
  strip): `src/lib/marketing.ts`. The chat assistant answers from the same file.
- **Booking link**: `src/lib/site.ts` (default) or `NEXT_PUBLIC_BOOKING_URL`.
- **Project card line and coded thumbnail**: `src/lib/project-visuals.ts`, keyed by project
  slug. Thumbnails are drawn in code (`src/components/site/project-thumb.tsx`), so there is
  no image to upload for cards. A project without an entry falls back to its summary and a
  thumbnail derived from its category and stack. A project with an entry shows a large
  version of its diagram at the top of its page (`system-diagram.tsx`); one without an entry
  shows the cover image uploaded in `/admin`.
- **Reviews figure**: the rating and review count come from the `fiverr` site setting in
  `/admin` → Settings. The platform name and profile link are never shown on the public site.

## Chat assistant

The floating assistant posts to `POST /api/chat` (`{ message, sessionId }`). The route
validates with zod (message 1–500 characters), caps the body at 4 KB and rate-limits to 20
messages per IP per 10 minutes. If `CHAT_WEBHOOK_URL` is set, the message is forwarded to
that n8n webhook, which must answer with JSON `{ "reply": "..." }` (n8n's AI Agent default
`{ "output": "..." }` also works). If it is not set, or the webhook fails or times out
(15 s), the assistant answers from `src/lib/assistant.ts`, which is built from the FAQ and
services copy. Replies are rendered as plain text, and the follow-up button under a reply is
always chosen from a fixed list in the widget, never from the webhook response.

## Commands

```bash
npm ci               # install exactly what package-lock.json says (use this in CI/hosting)
npm run dev          # local dev server on http://localhost:3000
npm run lint         # ESLint (next lint)
npx tsc --noEmit
npm run build        # production build; fails on type or lint errors
npm start            # serve the production build (reads process.env.PORT, default 3000)
npm run db:migrate   # LOCAL ONLY: apply supabase/migrations/*.sql, ensure the media bucket
npm run db:seed      # LOCAL ONLY: idempotent content seed (projects + site settings)
```

Node.js 20 or newer is required (`engines.node`).

## Environment variables

Copy `.env.example` to `.env.local` for local work. Never commit real values.

| Variable | When | Notes |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | build | Public origin, no trailing slash. Used for `metadataBase`, Open Graph URLs, `robots.txt`, `sitemap.xml`. Falls back to `http://localhost:3000`. |
| `NEXT_PUBLIC_SUPABASE_URL` | build | `https://<ref>.supabase.co`. Also read by `next.config.ts` (the build fails without it). |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | build | Anon / publishable key. Public reads only; RLS exposes published rows. |
| `SUPABASE_SERVICE_ROLE_KEY` | runtime, server only | Used by admin server actions and `/api/admin/upload`. Never reaches the browser. |
| `ADMIN_EMAIL` | runtime, server only | The single email allowed into `/admin` (case-insensitive). |
| `CONTACT_WEBHOOK_URL` | runtime, server only | n8n webhook that receives `{ name, email, phone, message }` from `/api/contact`. |
| `CHAT_WEBHOOK_URL` | runtime, server only, optional | n8n webhook for the chat assistant. See "Chat assistant". |
| `NEXT_PUBLIC_BOOKING_URL` | build, optional | Overrides the booking link used by every "Book a free call" button (https only). |
| `NEXT_PUBLIC_GA_ID` | build, optional | Google Analytics 4 measurement ID (`G-XXXXXXXXXX`). Unset means no analytics script and no events. See "SEO and analytics". |
| `NEXT_PUBLIC_GSC_VERIFICATION` | build, optional | Google Search Console code (the `content` value of the "HTML tag" method). Adds the `google-site-verification` meta tag. |
| `SUPABASE_DB_URL` | **local only** | Postgres connection string for `npm run db:migrate`. Use the Session pooler string from Supabase → Connect (IPv4). **Do not add this on Hostinger.** |

`NEXT_PUBLIC_*` values are inlined at build time, so they must exist before `npm run build`
runs. Runtime values are read by the server on each request.

## Blog

Posts are written in `/admin` → **Blog** and stored in the Supabase `posts` table
(`supabase/migrations/0002_posts.sql`; apply it once with `npm run db:migrate` or by pasting
the file into Supabase → SQL Editor). Until the table exists the site works as before and
simply shows no blog.

- **Writing a post:** New post → title (the slug fills itself), a summary of up to 200
  characters (also the description shown in Google), tags, and the body in Markdown. Use
  `##` for section headings; the title is added for you. **Insert image** uploads a picture
  and drops it into the body; replace "Describe this image" with real alt text.
- **Publishing:** turn on **Published** and save. The post appears on `/blog`, in the
  sitemap and in the RSS feed straight away, and the Blog link appears in the menu and
  footer with the first published post. The publish date is set once and kept.
- Each post gets `BlogPosting` and `BreadcrumbList` structured data, its own share image
  and a byline (`founderName` in `src/lib/site.ts`). Raw HTML in a post is shown as text,
  never executed.

## SEO and analytics

- **Share images** are drawn in code at 1200x630: `src/app/opengraph-image.tsx` for the site
  and `src/app/projects/[slug]/opengraph-image.tsx` for each project (its title and
  category). Both use `src/lib/og.tsx`. There is no image file to update.
- **Structured data**: `ProfessionalService` and `FAQPage` on the home page, `Service` (one
  per entry in `src/lib/marketing.ts`) on `/services` and on each service page, `CreativeWork` on each project, and
  `BreadcrumbList` on the inner pages (`breadcrumbList()` in `src/lib/seo.ts`).
- **Internal links**: each service has a `projectCategory` in `src/lib/marketing.ts`. Up to
  three published projects in that category are shown on that service's page,
  and each project page links back to its service. A service without a `projectCategory`
  (currently CRM and sales automation) shows no project links.
- **Pages with a `[param]` folder** (`projects`, `services`, `blog`, `admin/...`) sit outside
  the `(site)` and `(dashboard)` folders: behind the live CDN their scripts otherwise return
  404 and the page fails. Add new ones the same way.
- **`public/llms.txt`** summarises the business for AI crawlers. It is a static file with
  the production domain written in; update it by hand when services or key URLs change.
- **Icons and manifest**: `src/app/favicon.ico`, `icon.png`, `apple-icon.png`,
  `src/app/manifest.ts` and `public/icon-192.png` / `icon-512.png`, all cut from the logo.
- **Analytics is off by default.** Set `NEXT_PUBLIC_GA_ID` on Hostinger and redeploy to
  load GA4 on the public pages (never on `/admin`). Four events are sent:
  `book_call_click` (any link to the booking URL), `contact_form_submit` (after the form
  is accepted), `checklist_request` (after the checklist email box is accepted) and `chat_opened`. Set `NEXT_PUBLIC_GSC_VERIFICATION` to verify the site in
  Google Search Console.
- **Security headers** are set for every response in `next.config.ts`. There is no
  Content-Security-Policy; adding one means allowing Supabase storage, cal.com and Google
  Analytics explicitly.

## Content model

`supabase/migrations/0001_content.sql` creates `projects`, `testimonials` and
`site_settings` with `updated_at` triggers and row level security: anyone may read
published rows (and settings); there are no write policies, so every write goes through
server code using the service role. Uploaded images go to the public `media` bucket
(created by `npm run db:migrate`) under `projects/<slug>/<uuid>.<ext>`.

The public page reads through `src/lib/content.ts` (cached, tag `content`). Every admin
write calls `revalidateTag("content")`, so the site updates immediately without a
redeploy.

## Admin panel

- Sign in at `/admin/login` with the Supabase Auth user whose email equals `ADMIN_EMAIL`.
  Sign-ups are disabled in Supabase; there is no password reset on the site. To reset the
  password, use Supabase → Authentication → Users.
- **Adding a project:** Projects → New project. Fill in title (the slug fills itself),
  category, summary (max 200 characters), the description and the one-per-line lists.
  Click **Upload cover** to store an image (JPEG/PNG/WebP up to 5 MB) or paste an image URL.
  Turn on **Published** and, to show it on the home page, **Featured**, then **Create
  project**. Use the arrows in the list to reorder; the home page shows featured projects in
  that order.
- Deleting a project also deletes its uploaded files under `media/projects/<slug>/`.

## Keeping Supabase awake

Free Supabase projects pause after 7 days without API traffic. The public page is cached
(one-hour entries plus tag revalidation on every admin save), so a quiet week can pass
without the site itself touching Supabase. Give the operator's n8n a heartbeat:

1. **Schedule trigger**: every 2 days.
2. **HTTP Request** node: `GET {NEXT_PUBLIC_SUPABASE_URL}/rest/v1/site_settings?select=key&limit=1`
   with two headers, `apikey: <anon key>` and `Authorization: Bearer <anon key>`.

The anon key is public by design (it ships in the page bundle and RLS limits it to
published rows), so storing it in n8n is safe. If the page ever renders without work
examples or the review rating, the database was unreachable; the page still
returns 200 and heals itself within an hour once Supabase answers again.

## Deploying changes

A push to `main` is enough: Hostinger rebuilds and restarts the app automatically. No
hPanel changes were needed for Round 3.

## Contact form

The browser posts to `POST /api/contact`. The route validates with zod (name 2–100,
email, optional phone up to 30 chars, message 10–2000), drops requests where the hidden
`website` honeypot field is filled (responds 200, forwards nothing), caps the body at 16 KB,
rate-limits to 5 requests per IP per 10 minutes (in-memory, per process, resets on restart),
and forwards valid submissions to `CONTACT_WEBHOOK_URL` with a 10-second timeout.

## Deploying on Hostinger (Business web hosting, Node.js web app)

Steps below follow Hostinger's documentation as of 2026-09-18
(docs.hostinger.com/node.js). Items marked **unverified** were not checked against the
live hPanel UI.

1. hPanel → **Websites** → **Add Website** → **Node.js web app** (older support pages call
   it "Deploy Web App").
2. Choose **Import Git repository** → **Connect with GitHub**. This installs the Hostinger
   GitHub App on the GitHub account; grant it access to `saern2/orchids-sami-automates`.
3. Select repository `saern2/orchids-sami-automates`, branch **`main`**, root directory `/`.
4. Build settings:
   - Framework preset: **Next.js** (auto-detected from `package.json`).
   - Build script: `build` (runs `npm run build`).
   - Node.js version: **20** (18/20/22/24 are offered; the default is 22, either works).
   - Package manager: **npm** (detected from `package-lock.json`).
   - There is no separate start-command field for Next.js: Hostinger forces
     `output: "standalone"` at build time and runs the generated server itself, listening on
     the port it assigns via `PORT`. `npm start` is used only for local checks.
   - **unverified**: whether an install command field exists (docs mention `npm install`
     only).
5. **Environment variables** (add before the first build; "Import .env" also works):
   - `NEXT_PUBLIC_SITE_URL`
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `ADMIN_EMAIL`
   - `CONTACT_WEBHOOK_URL`

   Do **not** add `SUPABASE_DB_URL`; migrations run from a developer machine only.
6. Deploy. **Auto-deployment** on push to `main` is enabled automatically for Git-connected
   apps (shown as an "Auto-deployment" chip on the dashboard); use **Redeploy** for a manual
   run. **unverified**: whether it can be toggled off.
7. After the first deploy, open `/`, `/robots.txt`, `/sitemap.xml`, sign in at
   `/admin/login`, and submit the contact form once to confirm the webhook receives it.

Notes:

- The Hostinger filesystem is replaced on every deploy (`hbuilds/<version>`); nothing
  written at runtime survives. That is why images live in Supabase Storage.
- Build and install each have a 15-minute limit; the Business plan has 3 GB RAM.
- Do not set `output: "export"`; the site needs the Node runtime for `/api/*`, the
  middleware and server actions. The middleware is configured for the Node.js runtime; no
  route exports `runtime = "edge"`.
- `next.config.ts` must export a plain object (it does), not a function.
