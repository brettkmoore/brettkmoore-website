# brettkmoore-website

The brettkmoore.com source repo. Currently serving the older single-page HTML landing at `index.html`.

## Where the v2 work lives

The canonical source of truth for the v2 site copy and Knowledge Panel strategy is the Content Pack at:

- [`content/brett-k-moore.content-pack-v2.md`](content/brett-k-moore.content-pack-v2.md)

This pack supersedes the v1 Dream Date / $997 Session / $2,997 Sprint offer ladder. The v2 positioning is author / podcaster / multi-business operator with no public offers, no booking calendar, and no coaching pitch. See the pack itself for the full IA, copy, JSON-LD schema plan, and KP readiness checklist.

## Current state vs. target state

Current: single-file HTML landing page at `index.html`. Holds the old positioning.

Target: a Next.js 16 + Tailwind v4 + shadcn-ui tenant of the `personalbrand-template` chassis (https://github.com/givewebdesign/nextjs-site-template) with the v2 Content Pack applied to `src/config/tenants/brett-k-moore.ts`. The chassis migration is the next workstream.

## Voice rules

Every piece of copy in this repo follows the HQ voice rules: no em dashes, no banned vocabulary (essentially, leverage, robust, seamless, empower, elevate, unlock, supercharge, delve, navigate, tapestry, multifaceted), no "X, not Y" patterns, no emoji. See section "Voice rules" in the Content Pack for the full list.

## Deployment

Deploys to Vercel on push to `main`. Domain: https://brettkmoore.com
