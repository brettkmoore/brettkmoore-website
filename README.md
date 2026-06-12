# brettkmoore.com

The public site for Brett K Moore: author, podcaster, and multi-business operator. A content and credibility surface, not a sales funnel. No coaching pitch, no booking funnel, no offer cards.

Built to BRAND-DNA v2 (Greg Isenberg style, locked 2026-06-11): Warm Paper ground, Near Black ink, Operator Sage accent, Fraunces italic display, Inter body, JetBrains Mono metadata.

## Stack

- Next.js 16 (App Router) and React 19
- TypeScript
- Tailwind v4
- Fonts via `next/font/google` (Fraunces, Inter, JetBrains Mono)
- CSS-only scroll reveals (no animation library), no-JS safe
- Five-entity JSON-LD graph (Person, Book, PodcastSeries, WebSite) for the Knowledge Panel strategy

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run typecheck
```

## Environment

Copy `.env.example` to `.env.local` and set:

- `NEWSLETTER_WEBHOOK_URL` — endpoint for the Brett's Letter subscribe form (GHL inbound webhook, Resend, or Formspree). When unset, `/api/subscribe` accepts and logs the submission so the form still works in preview.
- `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` — set to enable the privacy-respecting Plausible analytics tag.
- `NEXT_PUBLIC_SITE_URL` — canonical URL for metadata and sitemap.

## Structure

```
src/
  app/            layout, page, globals.css, api/subscribe, sitemap, robots, icon
  components/     Nav, Hero, FeaturedContent, Methodology, CompaniesGrid,
                  Newsletter, Footer, Wordmark, Portrait, JsonLd, Analytics, Reveal
  lib/            content.ts (all copy and data), clsx.ts
```

All copy lives in `src/lib/content.ts`. Voice rules are enforced there: no em dashes, no banned vocabulary, no "X, not Y" patterns, no emoji.

## Open items

- Portrait photo: none exists yet. The hero renders an on-brand monogram medallion. Drop a square headshot at `public/brett-k-moore.jpg` and swap the medallion in `Portrait.tsx`.
- Social handles: Instagram and LinkedIn are verified. YouTube and X render in the footer but are unverified, so they are held out of the JSON-LD `sameAs` until confirmed.
