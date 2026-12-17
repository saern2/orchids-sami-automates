# Redesign: reference-style site, new pages, chat assistant

## Scope
- Whole public site restyled: one type family (Inter, self-hosted), large medium-weight
  headings, hairline panels, pill buttons with an arrow disc, brand purple/blue kept.
- Positioning widened from call answering to a full AI automation agency: voice agents,
  chatbots, lead generation, CRM and sales automation, workflow automation, custom AI apps.
- New pages: /services, /projects, /projects/[slug], /industries, /about, /contact,
  /privacy, /terms. Home page project modal replaced by project pages.
- Floating chat assistant with built-in answers and an optional n8n webhook.
- Review platform name and links removed from the public site; rating and count kept.

## Frontend
- Public pages are server components. Client JavaScript is limited to the navbar menu,
  the contact form and the chat widget. framer-motion is no longer used on public pages.
- One entrance animation (hero). The call demo loop and the scrolling strip stop under
  `prefers-reduced-motion`.
- Keyboard: skip link, visible focus ring, Escape closes the chat, FAQ uses native
  `<details>`.

## Backend
- `POST /api/chat`: zod validation, 4 KB body cap, 20 requests / IP / 10 min, 15 s upstream
  timeout, scripted fallback on any webhook failure.
- `POST /api/contact`: unchanged behaviour; rate limiter moved to `src/lib/rate-limit.ts`.
- `/projects/[slug]`: slug validated with the existing `slugSchema` before lookup; lookup is
  an in-memory match against the cached list of published projects, so no user input reaches
  a query.

## Security notes
- Webhook replies are treated as untrusted: only a string `reply`/`output` is accepted,
  truncated to 1,500 characters, rendered as text. Links shown under a reply come from a
  fixed client-side list.
- JSON-LD output escapes `<` so database content cannot close the script tag.
- No secrets in the client bundle: both webhook URLs are server-only environment variables.
- Admin routes, middleware and RLS are untouched.
