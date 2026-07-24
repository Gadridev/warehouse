# WarehouseOS — UI only (Sprint 1)

This is the **UI layer only** for the auth/session foundation described in the
brief. There is no NextAuth, MongoDB, Zod, or middleware wired up yet — every
form just prevents default submit and has a `// TODO` where the logic goes.
That part we build together next.

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4 (tokens defined in `app/globals.css` via `@theme inline`)
- `next/font/google`: Oswald (display), Inter (body), IBM Plex Mono (data/labels)

## Design direction — "Loading Dock Terminal"

Instead of a generic dashboard look, the UI borrows from real warehouse
paperwork: intake manifests, crate stencils, hazard tape, punch cards.

- **Color** — dark graphite/steel surfaces (`graphite-950`, `steel-900/850/800/700`),
  paper-white text, hazard amber as the primary accent, signal blue and
  caution red for status, go-green for "on shift" / success states.
- **Type** — Oswald (condensed, stenciled) for headings, Inter for body copy,
  IBM Plex Mono for ticket numbers, timestamps, emails, and form labels.
- **Signature element** — `TicketCard` (`components/ui/TicketCard.tsx`): a
  card framed like an intake ticket, with crate-stencil corner brackets and a
  barcode strip + ticket number. Used for the login form, register form, and
  the dashboard's ID/clock-in card.

## Structure

```
app/
  page.tsx              Landing / splash (links to /login, /register)
  login/page.tsx         /login — sign-in form (UI only)
  register/page.tsx      /register — sign-up form (UI only)
  dashboard/
    layout.tsx            Protected shell: Header + Footer
    page.tsx               Welcome, ID/clock-in card, upcoming-modules grid
components/
  Header.tsx              Logo, Dashboard link, user badge, logout button
  Footer.tsx              WarehouseOS + current year
  AuthShell.tsx           Centered shell used by /login and /register
  ui/
    TicketCard.tsx          Signature bracket+barcode card
    Field.tsx                Labeled input w/ hint + error state
    Button.tsx                primary / secondary / ghost / danger variants
    AlertBanner.tsx            form-level error/success banner
    StatusPill.tsx              "En poste" style status dot
    UpcomingModuleCard.tsx      dashed placeholder cards (products/stock/movements)
    Logo.tsx                     WarehouseOS wordmark
```

## What's intentionally left as placeholders

- `app/dashboard/layout.tsx` — `placeholderUser` object, swap for the real
  session (e.g. `getServerSession`).
- `app/dashboard/page.tsx` — `session` object (name/email/id/connectedAt).
- `app/login/page.tsx`, `app/register/page.tsx` — `handleSubmit` bodies and
  the `showServerError` flags that reveal `AlertBanner`.
- No `middleware.ts` yet — routes aren't actually protected.

## Run it

```bash
npm install
npm run dev
```

Then visit `/`, `/login`, `/register`, `/dashboard`.
