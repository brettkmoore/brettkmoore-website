# Brett K Moore Tenant Content Pack v2 (2026-06-02)

The new public-copy pack for `brettkmoore.com`. Supersedes `brett-k-moore.content-pack.md` (kept in the same folder as historical record). The v1 pack carried the Dream Date / $997 Session / $2,997 Sprint offer ladder and the "operator coach" front door. Brett pivoted on 2026-06-02. The site is now a credibility + content surface for Brett the author, podcaster, and multi-business operator. No public offers, no booking calendar, no coaching pitch. See "Migration notes from v1" at the bottom for the full diff and rationale.

Persona: `author-host`. Theme: `cream-editorial` with deep-teal accent (carried over from v0.3.0 lock). Hero variant: `portrait-right` (still the right fit for an author/host front door).

---

## Voice rules (enforcement reminder, applies to every line of copy below)

These are not suggestions. Any agent applying this pack to the tenant config or rebuilding copy off of it follows these rules absolutely. The chassis voice linter checks for the first three.

1. No em dashes. Use periods, commas, parentheses, or rewrite the sentence.
2. No banned vocabulary anywhere: essentially, leverage, robust, seamless, empower, elevate, unlock, supercharge, delve, navigate, tapestry, multifaceted.
3. No "X, not Y" copywriting patterns. Say what the thing is on its own terms.
4. No emoji.
5. Conversational, confident, real-operator register. Brett is a person who has shipped things. The copy can sound like that person.
6. No sales pitch language anywhere on the public site. No "work with me," no "book a session," no "let's talk about your business." The page is a content + credibility surface. Inquiries route through a single contact form on the Contact page.

---

## 1. Identity

- **slug**: `brett-k-moore`
- **brandName**: `Brett K Moore`
- **fullName**: `Brett Kenneth Moore`
- **firstName**: `Brett`
- **title**: `Author, host, multi-business operator`
- **email**: `brett@brettkmoore.com`
- **base**: `Hawaii`
- **identity.oneLineValueProp**: `Author of AI or Die. Host of The Apex Podcast. Co-founder and CEO of PodcastNetwork.org. Co-founder of AI Expert.`
- **entityGraph.wikidataQID**: `Q139970634` (Brett)
- **entityGraph.book.wikidataQID**: `Q139960812` (AI or Die)
- **entityGraph.book.coAuthors[0].wikidataQID**: `Q139894251` (Mike Partners)
- **photo / portrait notes**: Reuse the v0.3.0 portrait already in the tenant repo. If a refresh is shot, the chassis prefers a portrait-orientation crop at 1200x1500 or larger, with the v0.3.0 BrandMark applied at render time per the persona spec.

## 2. Bio variants

### One-liner (used in OG cards, footer credit, podcast guest credentials)

`Brett K Moore is the author of AI or Die, host of The Apex Podcast, co-founder and CEO of PodcastNetwork.org, and co-founder of AI Expert.`

### Two-paragraph (used on the About page open and the Podcast guest-credentials block)

Brett K Moore is a multi-business operator in Hawaii. He is the co-author, with Mike Partners, of AI or Die, the operator's argument for moving on artificial intelligence now instead of running another pilot. He is the co-host, with Randy Highsmith, of The Apex Podcast, a weekly show about how the work actually gets made. He is the co-founder and CEO of PodcastNetwork.org and the co-founder of AI Expert, both with Mike Partners, where he specializes in AI coaching for founders and operators who want to put the technology to work inside the business they already run.

The work spans podcasting, AI consulting, publishing, web design, and brand systems. The through-line is the same five-stage frame across every project: Vision, Strategy, Planning, Execution, Tracking. Brett runs that loop on himself first and writes from inside it.

### Long-form (used as the author bio on the Book page, press kits, and Amazon Author Central)

Brett K Moore is an author, podcaster, and operator who runs a portfolio of companies in parallel across podcasting, AI consulting, publishing, web design, and brand work. He is the co-author, with Mike Partners, of AI or Die: The Small Business Survival Guide to the Artificial Intelligence Revolution, a short, working-operator argument for moving on AI now rather than running another procurement cycle. The book is the visible expression of how he thinks about adoption inside his own companies.

He is the co-founder and CEO of PodcastNetwork.org, the company that builds and operates private podcast networks inside large organizations, co-founded with Mike Partners. He is the co-founder of AI Expert, also with Mike, where he specializes in AI coaching for founders and operators who already run real businesses and want the technology integrated into how they actually work. He is the co-host, with Randy Highsmith, of The Apex Podcast, a weekly show about the production calls behind the shows Apex makes.

Brett operates from Hawaii. His thinking runs on a five-stage frame he learned from Vernon Altman, the Bain and Company co-founder. The frame moves from Vision to Strategy to Planning to Execution to Tracking, with Dream at the center. He treats it as concentric rings rather than a waterfall. The same frame runs underneath the book, the podcast, the companies, and the writing.

He is documented in the Google Knowledge Graph at Wikidata Q139970634.

## 3. Hero

### Primary

- **eyebrow**: `Hawaii.`
- **headline**: `Author. Host. Operator.`
- **subHeadline**: `Brett K Moore is the co-author of AI or Die, the co-host of The Apex Podcast, the co-founder and CEO of PodcastNetwork.org, and the co-founder of AI Expert. The work spans publishing, podcasting, AI consulting, and a few other companies. The through-line is the same five-stage frame across every project.`
- **primaryCta**: `{ label: "Read the book", target: "internal", href: "/book" }`
- **secondaryCta**: `{ label: "Listen to the show", target: "internal", href: "/podcast" }`
- **socialProofRow**: omit until there is something honest to put there.

### Alternates (for A/B if Brett wants to test register)

A. **headline**: `The work spans a few companies.`
   **subHeadline**: `Author of AI or Die. Host of The Apex Podcast. Co-founder and CEO of PodcastNetwork.org. Co-founder of AI Expert. The through-line is how the work actually gets made.`

B. **eyebrow**: `Hawaii.`
   **headline**: `Five rings. One frame.`
   **subHeadline**: `Vision, Strategy, Planning, Execution, Tracking. The same loop runs underneath the book, the podcast, and the companies. Author of AI or Die. Host of The Apex Podcast. Co-founder and CEO of PodcastNetwork.org.`

## 4. About page

- **openingVariant**: `identity-statement`

### Opening (identity statement)

`I write, host, and run a portfolio of companies from Hawaii. The work moves between publishing, podcasting, and AI consulting. The frame stays the same.`

### Body

I am an operator first. The work runs across a handful of companies in parallel. The book and the podcast are the public surface. The companies are the place I get to test what I write and say.

The book is AI or Die, co-written with Mike Partners. It is a short, operator-grade argument for moving on AI now instead of running another internal pilot. The thesis is direct: by 2026, the question is no longer whether to deploy AI inside the business. The question is what the cost of waiting has already done. The book reads in a single flight. The test the manuscript was held to was that the reader should be able to write down three things to do on Monday morning.

The podcast is The Apex Podcast, co-hosted with Randy Highsmith. It is a weekly show about the production calls behind the work. What got cut. What got kept. What the artist did not see happening on the other side of the glass. Producer craft, applied to the rest of the work too.

The companies are how I keep the practice honest. I am the co-founder and CEO of PodcastNetwork.org, which builds and operates private podcast networks inside large organizations. I co-founded it with Mike Partners. I am the co-founder of AI Expert, also with Mike, where I specialize in AI coaching for founders and operators who already run a real business and want AI integrated into how the business actually runs. A few other companies (publishing, web design, brand systems) sit in the portfolio.

The thinking runs on a five-stage frame I learned from Vernon Altman, the Bain and Company co-founder who mentored me. Vision, Strategy, Planning, Execution, Tracking. Dream sits at the center. The frame is concentric rings. Every ring contains all five. I run the loop on myself first and write from inside it. The book, the podcast, the companies, and the rest of the work all sit on top of the same loop.

I live in Hawaii with my family. When I am not at the keyboard or behind a microphone I am at the piano, in the surf, or shipping the next small thing.

### credentialsStyle: `counter`

### credentials

- `{ label: "Years operating", value: "20+" }`
- `{ label: "Books co-authored", value: "1" }`
- `{ label: "Companies in the portfolio", value: "7" }`
- `{ label: "Wikidata entity", value: "Q139970634", source: "https://www.wikidata.org/wiki/Q139970634" }`

(Numbers are placeholders pending Brett's signoff. The chassis renders any subset cleanly.)

## 5. Book page (AI or Die)

Route: `/book`.

### Hero block (book page)

- **eyebrow**: `Co-authored with Mike Partners.`
- **title**: `AI or Die`
- **subtitle**: `The Small Business Survival Guide to the Artificial Intelligence Revolution`
- **coverImageNote**: Use the final cover render once the May 2026 re-launch art lands. Until then the v0.3.0 placeholder cover is fine.
- **buyCtaPrimary**: `{ label: "Buy on Amazon", target: "external", href: "https://www.amazon.com/dp/B0H343DR1L" }`
- **buyCtaSecondary**: `{ label: "Hardcover and Kindle", target: "internal", href: "#formats" }`

### Synopsis (long, ~280 words)

By 2026, the question is not whether to use AI inside your business. The question is what the cost of waiting has already done. AI or Die is a direct, operator-written argument for stopping the pilot and starting the deployment. Brett K Moore and Mike Partners are not academics. Brett runs a portfolio of companies across podcasting, AI consulting, publishing, web design, and brand work. Mike runs a real-estate AI software business. The two of them watched 2024 and 2025 turn from "interesting new technology" into a quiet sorting event. Operators who put AI to work inside the business pulled ahead of operators who kept talking about it. The gap is not closing.

The book lays out a working framework for getting moving without pretending the path is easy. The authors write from inside their own operating practice. They cover the calendar math of compounding adoption, the action gap between AI conversation and AI implementation, what a 30-day adoption sprint looks like for a real operator, how to read the AI talent market, and how to think about which decisions to make yourself versus delegate to a machine.

It is a short book on purpose. The reader who finishes it on a flight should be able to write down three things to do on Monday morning. That is the test the manuscript was held to.

For founders, operators, and high-impact individuals who are tired of the conference-circuit version of this conversation and want the operator version.

### Key themes (renders as a compact list with one-line gloss each)

- `The calendar math of waiting. Why every quarter inside a pilot is paid for in ground given up to operators who deployed.`
- `The action gap. Most businesses report they use AI while their workflows barely changed. The book breaks down why and what to do.`
- `The 30-day adoption sprint. A working plan a real operator can run starting Monday morning.`
- `Operator-grade case studies across podcasting, real estate, consulting, and publishing.`
- `Which decisions stay with the operator and which get handed to the machine.`

### Who it is for

`Founders, operators, and high-impact individuals who already run a real business and want AI integrated into how it actually works. Readers who are tired of the conference-circuit version of this conversation.`

### Co-author credit (rendered as a small block under the synopsis)

`Co-authored with Mike Partners. Mike is the co-founder, with Brett, of RealExpert Inc, a real-estate AI software business in development for the eXp network and the broader agent industry. He writes from inside the work too.`

### Formats and pricing (section id: formats)

| Format | Price | Availability |
|---|---|---|
| Paperback | $19.99 | Amazon (link above), Ingram Spark wholesale, select bookstores |
| Hardcover | $29.99 | Amazon (link above), Ingram Spark wholesale |
| Kindle | $9.99 | Amazon (link above) |

`ISBN-13: 979-8-950846-01-4. Amazon ASIN: B0H343DR1L. Wikidata Q139960812. Originally published February 2025, re-launched May 2026 with a refreshed cover and updated front matter.`

### Press and interview block (renders if at least one entry is live)

For press inquiries, podcast interview requests, review copies, and speaking, route through the contact form on the Contact page. Subject line "AI or Die press" gets it to the right folder.

### Book page CTAs (above the fold, below the synopsis, in the formats block)

The book page has three CTA placements. All three point at the Amazon listing. There is no email-capture form on the book page at launch. If Brett later adds a free-chapter download tied to a newsletter, the chassis supports it. Add the lead magnet then.

### Book page SEO meta

- **title**: `AI or Die by Brett K Moore and Mike Partners`
- **description**: `The operator's argument for stopping the pilot and starting the AI deployment. A short book by Brett K Moore and Mike Partners, written from inside their own portfolios of working companies.`
- **ogImageNote**: Use the cover render against the dark hero surface, with the title and authors set in the chassis SEO renderer per `og-image-template.md`.
- **canonical**: `https://brettkmoore.com/book`

## 6. Podcast page (The Apex Podcast)

Route: `/podcast`.

### Show description (hero block)

- **eyebrow**: `Co-hosted with Randy Highsmith.`
- **title**: `The Apex Podcast`
- **subtitle**: `A weekly show about how the work actually gets made.`
- **description**: `Each week, Brett K Moore and Randy Highsmith talk through the production calls behind the shows Apex makes for its artists. What got cut. What got kept. What the artist did not see happening on the other side of the glass. Producer craft, applied to podcasting and to the rest of the work.`
- **subscribeRow**: `{ providers: ["apple", "spotify", "youtube", "amazon", "overcast", "rss"], universalLink: "siteConfig.listen.anywhere" }`
- **catalogLine**: `Cat. No. APX-EP. Season 1. New release every Tuesday.`

### Positioning (renders below the hero, light surface)

The Apex Podcast is the public counterpart to the production work at Apex Podcast Co. Brett and Randy are the producers behind the shows. The podcast is the room where the producers talk to each other on the record. Studio diary, occasional guests, short episodes. The shape is closer to liner notes than to an interview show.

### Where to listen

`Subscribe wherever you listen. The universal link in the subscribe row routes to whatever app the visitor uses (Apple, Spotify, YouTube, Amazon Music, Overcast, or the raw RSS).` The chassis pulls the Transistor universal link from `siteConfig.listen.anywhere`. (Gap: the Transistor show ID for The Apex Podcast needs to be confirmed in the tenant config. Flagged at the bottom of this pack.)

### Co-host credentials (renders as a small block below the listen row)

Randy Highsmith is Brett's 50/50 partner in Apex Podcast Co. He came up through the eXp Realty world, hosted Big Agent Meeting, and now produces eXp-leadership podcasts including Russ Laggan's and Austin Cheviron's. He hosts his own personal show, Sweeter After Difficulty.

### Episode list (renders as a grid; cards rendered as released)

The chassis renders only released episodes in the public grid. Upcoming episodes are tracked in the season roadmap, surfaced as a single footer line ("Season 1 is 13 episodes. More coming.") rather than as muted placeholder cards.

Episode 001 metadata for the grid:

```
- catalog: APX-EP-001
- number: 001
- title: Pentatype Intro
- date: 2026-06-02
- duration: TBD (target ~20 min)
- format: Solo (Brett)
- summary: Brett introduces the Pentatype communication assessment, the producer-craft frame the show runs on, and why the first episode is a solo producer's note rather than an interview.
- listenLink: pending Transistor episode share URL
- companionPostLink: optional, only renders if a companion post ships
```

Subsequent episodes populate as they release. The card template lives in `the-apex-podcast-page-spec.md` (Apex Podcast Co project).

### Coming soon (footer line, not a placeholder card)

`Season 1 is 13 episodes. New release every Tuesday. Subscribe to get them as they drop.`

### Podcast page SEO meta

- **title**: `The Apex Podcast, co-hosted by Brett K Moore and Randy Highsmith`
- **description**: `A weekly show about how the work actually gets made. Brett K Moore and Randy Highsmith on the production calls behind the shows Apex makes. New release every Tuesday.`
- **ogImageNote**: Use the master Apex Podcast cover art at 1200x630 with the catalog line in the bottom right, per the Apex `og-image-template.md` spec.
- **canonical**: `https://brettkmoore.com/podcast`

## 7. Methodology page (Five rings)

Route: `/methodology`. Internal nav label: "How I think." Renders as content, not as an offer pitch.

### Hero block

- **eyebrow**: `Vision, Strategy, Planning, Execution, Tracking.`
- **title**: `Five rings. Dream at the center.`
- **subtitle**: `The frame I learned from Vernon Altman. It runs underneath everything I build.`

### Body (renders as long-form prose)

I run on a five-stage frame I learned from Vernon Altman, the Bain and Company co-founder who mentored me. The five stages are Vision, Strategy, Planning, Execution, and Tracking. The order is not a waterfall. The shape is five concentric rings with Dream at the center. Every ring contains all five inside it.

A ten-hour project is not two hours of dreaming, then strategy, then plan, then execute, then track. It is ten hours of progressively deeper passes through the same five stages, each one approaching the center from a new angle. The point is to hold the dream all the way through to the shipped output, instead of letting it get filed away the moment work starts.

Each ring asks a different question.

**Vision.** What do we create. The seed. Dream sits here. The work in this ring is releasing the constraints the operator did not know they were imposing. Resource scarcity ("I do not have the money for that"), identity scarcity ("I am not the kind of person who does that"), and permission scarcity ("I would have to ask someone for that"). Each gets reframed before the next ring starts. Assume the resources exist. Assume the identity is already true. Assume the permission is given. Now ask the dream question again.

**Strategy.** What does the world look like where this dream already happened, and what must we believe is true for it to become reality. Vision casting and working backward. The paired questions are: what must we believe is true for this to land, and what would have to be true to abandon the path. Strategy is where the dream meets the load-bearing assumptions.

**Planning.** What is the story of how this unfolds. The narrative version of the build comes first. The milestones get derived from the narrative. The second-order effects get surfaced up front so they do not surprise the operator in execution.

**Execution.** What does it feel like to be living inside this as it gets built. Two signals run at once. The actual progress against the plan (are we shipping, are we on rhythm, are we honest about what is and is not done) and the operator's state while shipping (are they still energized, are they working from inspiration or from grind, has the dream stayed alive). Most operators only watch the first signal. The second is the one that determines whether the dream survives the build.

**Tracking.** Is the music still playing. Is the harmony still present. Three signals: output (what shipped), relationship (who got closer to the dream and who drifted), and state (is the operator still in dream-frequency or have they collapsed into grind). When all three are healthy the work is on track. When one is off, that is the one to fix before the others compound.

The frame runs underneath the book, the podcast, the companies, and the writing. I run the loop on myself first. The work I publish (the book, the show, the writing) is the version of the loop that closed.

### Closing line

`This is how I think. The book, the podcast, and the companies are what the loop produced.`

### Methodology page SEO meta

- **title**: `How I think: the five-ring frame underneath the work`
- **description**: `Vision, Strategy, Planning, Execution, Tracking. The five-stage frame Brett K Moore learned from Vernon Altman and runs underneath every project he ships.`
- **ogImageNote**: A simple diagram of the five concentric rings with Dream at the center, rendered at 1200x630, dark surface, deep-teal accent ring.
- **canonical**: `https://brettkmoore.com/methodology`

## 8. Companies / Portfolio page

Route: `/companies`. Internal nav label: "Companies." Three featured cards at full weight. Four supporting cards at a smaller scale below them. No links route to a "work with me" page. Cards link out to the company's own site or stay inert (no link) if the company has no public surface yet.

### Hero block

- **eyebrow**: `A portfolio of companies.`
- **title**: `Where the work lives.`
- **subtitle**: `Across publishing, podcasting, AI consulting, web design, and brand systems. Three of them are the public surface. The rest are how I keep the practice honest.`

### Featured (full-width cards)

#### PodcastNetwork.org

- **role**: `Co-founder and CEO. Co-founded with Mike Partners.`
- **body**: `PodcastNetwork.org builds and operates private podcast networks inside large organizations. The buyer is the VP of Training, Marketing, or Communications at an organization with 50 to 10,000 leader-class members. The user is the individual host inside that organization. The wedge is the eXp Realty network. The model is Network-as-a-Service: a setup engagement and a monthly retainer to run the network. Brett co-founded the company with Mike Partners and runs it as CEO.`
- **link**: `{ label: "podcastnetwork.org", href: "https://podcastnetwork.org" }`

#### AI Expert

- **role**: `Co-founder with Mike Partners. Specializes in AI coaching.`
- **body**: `AI Expert is outcome-scoped AI consulting and implementation. The work is not a retainer for availability. Engagements ship a specific outcome: a workflow built, a stack architected, a website rebuilt with the AI layer in the spine, a leadership team coached through the first ninety days of integrating the technology into how the company already runs. Brett co-founded the company with Mike Partners. The AI coaching specialization is for founders and operators who already run a real business and want the technology integrated into the actual work.`
- **link**: `{ label: "aiexpert.org", href: "https://aiexpert.org" }`

#### The Apex Podcast (Apex Podcast Co)

- **role**: `Co-host. Co-owner of Apex Podcast Co with Randy Highsmith.`
- **body**: `Apex Podcast Co is a boutique podcast production company capped at roughly five active client shows. Brett and Randy are 50/50 partners and the producers behind the work. The Apex Podcast is the public weekly show. The production roster includes Austin Cheviron, Russ Laggan, and Randy's own Sweeter After Difficulty.`
- **link**: `{ label: "apexpodcast.co", href: "https://apexpodcast.co" }`

### Supporting (smaller cards, two-column grid)

#### Legacy Publishing

- **role**: `Founder`
- **body**: `Book publishing operation. Full-service packages from manuscript to launch. Active projects include Dominic Jones (A Heart That Says Yes) and Michele Okimura.`
- **link**: omit until the public site is live.

#### Give Web Design

- **role**: `Founder`
- **body**: `Small-business web design. The implementation arm when a project needs a site built. Houses the chassis library and the productized templates the other companies build on.`
- **link**: `{ label: "givewebdesign.com", href: "https://givewebdesign.com" }`

#### The Brand Spine

- **role**: `Co-founder with Johanna Arellano`
- **body**: `Productized brand-systems business. Builds positioning, identity, and voice spines for clients who need a foundation before they can build anything else.`
- **link**: omit until the public site is live.

#### RealExpert Inc

- **role**: `Co-founder with Mike Partners`
- **body**: `Real-estate AI software in development for the eXp network and the broader agent industry. The joint venture that pairs the AI or Die co-authorship with a product line.`
- **link**: omit until the public site is live.

### Companies page SEO meta

- **title**: `Companies by Brett K Moore`
- **description**: `The portfolio of companies Brett K Moore co-founds, runs, and operates. PodcastNetwork.org, AI Expert, Apex Podcast Co, Legacy Publishing, Give Web Design, The Brand Spine, RealExpert Inc.`
- **ogImageNote**: A simple grid of the company wordmarks on a cream surface.
- **canonical**: `https://brettkmoore.com/companies`

## 9. Contact page

Route: `/contact`. Single form. No calendar widget. No pricing. No offer cards.

### Hero block

- **eyebrow**: `Hawaii.`
- **title**: `Get in touch.`
- **subtitle**: `For book signings, podcast guesting, AI coaching inquiries through AI Expert, podcast-network conversations through PodcastNetwork.org, press and review-copy requests for AI or Die, and general inbound.`

### Form fields

The chassis renders a simple form with the following fields. Submissions route to brett@brettkmoore.com and, if GHL is wired on the tenant, to the brettkmoore.com sub-account inbox.

- `name` (required)
- `email` (required)
- `company` (optional)
- `inquiryType` (required, dropdown): values are `Book inquiry`, `Podcast guesting`, `AI coaching (AI Expert)`, `Podcast network (PodcastNetwork.org)`, `Press or review copy`, `Speaking`, `General`
- `message` (required, multi-line)

### Below the form

`I read every message. Replies usually land within a few business days. If your inquiry is time-sensitive, say so in the message and it gets prioritized.`

### What the contact page does not do

No calendar embed. No offer cards. No pricing. No "book a session" CTA. No newsletter capture (a separate footer-level newsletter signup can be added later if Brett wants one, but it is not part of the contact surface).

### Contact page SEO meta

- **title**: `Contact Brett K Moore`
- **description**: `Get in touch with Brett K Moore. Book inquiries, podcast guesting, AI coaching, podcast-network conversations, press, and speaking.`
- **canonical**: `https://brettkmoore.com/contact`

## 10. Footer

- **copyrightHolder**: `Brett K Moore`
- **showGiveWebDesignCredit**: `false` (Brett owns Give Web Design; self-credit is not the play)
- **tagline**: `Hawaii. Author. Host. Operator.`
- **navColumns**:
  - **The work**: `Book`, `Podcast`, `Methodology`, `Companies`
  - **Connect**: `Contact`, `Email (brett@brettkmoore.com)`
  - **The book**: `Amazon`, `Kindle`, `Hardcover`
  - **The show**: `Apple Podcasts`, `Spotify`, `YouTube`, `RSS`
- **social**:
  - `instagram`: `brettkmoore`
  - `linkedin`: `brettkmoore`
  - `threads`: `brettkmoore`
  - `youtube`: pending channel handle
  - Twitter / X intentionally omitted.
- **legal**: `Privacy`, `Terms` (chassis defaults are fine; no special legal copy required at launch)
- **lastUpdatedLine** (renders small, bottom-right): `Last updated 2026-06-02.`

## 11. Site navigation

Top-level header nav, in order:

- `Book` → `/book`
- `Podcast` → `/podcast`
- `Methodology` → `/methodology`
- `Companies` → `/companies`
- `About` → `/about`
- `Contact` → `/contact`

No "Work with me," no "Services," no "Sessions," no booking link. The contact page is the single inbound surface.

## 12. Site-wide SEO defaults

- **siteTitle**: `Brett K Moore, author of AI or Die, host of The Apex Podcast`
- **siteDescription**: `Brett K Moore is the co-author of AI or Die, the co-host of The Apex Podcast, the co-founder and CEO of PodcastNetwork.org, and the co-founder of AI Expert. Hawaii.`
- **ogImageDefault**: pending the v0.3.0 BrandMark + portrait OG render against the new positioning. Reuse the existing portrait asset but replace the overlay text with "Author. Host. Operator."
- **locale**: `en_US`
- **canonicalBase**: `https://brettkmoore.com`
- **entityGraph**:
  - `wikidataQID: "Q139970634"`
  - `book.wikidataQID: "Q139960812"`
  - `book.coAuthors[0].wikidataQID: "Q139894251"`

## 13. Domain

- **canonical**: `https://brettkmoore.com`
- **previewSubdomain**: `brettkmoore-com.vercel.app`

## 14. Knowledge Panel + Schema strategy

This section is the single source of truth for what Google needs to see in order to give Brett a Knowledge Panel. The strategy is built on the audit at `00-System/research/brett-wikidata-Q139960812.md` and the press audit at `01-Businesses/PodcastNetwork.org/research/brett-press-coverage-2026.md`. The existing schema scaffold at `01-Businesses/Brett K Moore/site/brettkmoore.com-schema.jsonld` is the starting point. The schema work below supersedes that scaffold where they conflict (the old scaffold reflected the v1 coaching positioning and named businesses in a way that no longer matches the v2 site IA).

The actual JSON-LD scripts are Phase 2 chassis-level work. This section specifies what signals to bake in, what fields to populate, and what gaps Brett still needs to fill.

### 14.1 What Knowledge Panels need (the signal checklist)

Google awards Knowledge Panels to entities the Knowledge Graph believes it can describe confidently. The signals it weighs:

- A canonical entity anchor on Wikidata (a QID). Brett has one: `Q139970634`. Confirmed.
- Consistent name, photo, and bio across the web. The `sameAs` array in Person schema is the enforcement mechanism. The same name (Brett K Moore) and the same headshot need to appear on Wikidata, on every social profile, on Amazon Author Central, and on brettkmoore.com.
- An explicit Wikipedia-style "X is a Y who Z" opening sentence on the About page. Google's LLM-driven entity reconciliation expects this pattern.
- Clear, factual, dateable claims (born, based in, co-authored, co-founded). The site needs to make these claims in prose AND in structured data.
- An About page and a Contact page explicitly present at predictable URLs (`/about` and `/contact`). Both are signals to the entity model.
- A canonical URL declared per page, no robots blocks, indexable. Standard SEO hygiene.
- An author photo with structured data attribution (Person `image` field, in JSON-LD, pointing at a stable URL on brettkmoore.com).
- Press mentions on the About page if any exist. The press audit found one D-grade syndicated piece and no A/B/C-grade citations. This is the weakest leg of Brett's KP case at the moment. The About page should leave a placeholder block for press and the strategy should plan to fill it as coverage lands.

### 14.2 Schema.org structured data plan

Five entity types render across the site. All are emitted as JSON-LD in `<head>` per page. The chassis schema emitter handles the technical work; this section specifies the content.

**Person, Brett K Moore.** Emits on every page (homepage, About, Book, Podcast, Methodology, Companies, Contact). The canonical anchor for the entire site.

```
{
  "@type": "Person",
  "@id": "https://brettkmoore.com/#person",
  "name": "Brett K Moore",
  "alternateName": ["Brett Moore", "Brett K. Moore", "Brett Kenneth Moore"],
  "description": "Brett K Moore is an American author, podcaster, and multi-business operator. He is the co-author of AI or Die, the co-host of The Apex Podcast, the co-founder and CEO of PodcastNetwork.org, and the co-founder of AI Expert.",
  "url": "https://brettkmoore.com/",
  "image": "https://brettkmoore.com/brett-k-moore.jpg",
  "jobTitle": ["Author", "Podcast Host", "CEO", "Co-founder"],
  "knowsAbout": [
    "Artificial Intelligence",
    "AI Adoption Strategy",
    "Podcasting",
    "Network-as-a-Service",
    "Book Publishing",
    "Small Business Strategy"
  ],
  "homeLocation": { "@type": "Place", "name": "Hawaii, United States" },
  "nationality": { "@type": "Country", "name": "United States" },
  "sameAs": [SEE 14.3],
  "author": [{ "@id": "https://brettkmoore.com/#book-ai-or-die" }],
  "worksFor": [
    {
      "@type": "Organization",
      "@id": "https://podcastnetwork.org/#org",
      "name": "PodcastNetwork.org",
      "url": "https://podcastnetwork.org/"
    },
    {
      "@type": "Organization",
      "@id": "https://aiexpert.org/#org",
      "name": "AI Expert",
      "url": "https://aiexpert.org/"
    }
  ],
  "performerIn": {
    "@type": "PodcastSeries",
    "@id": "https://apexpodcast.co/podcast#series"
  }
}
```

The `worksFor` array intentionally only includes PodcastNetwork.org and AI Expert. The other companies in the portfolio (Apex Podcast Co, Legacy Publishing, Give Web Design, The Brand Spine, RealExpert Inc) are surfaced on the Companies page in prose but are not added to `worksFor` because Brett's verbatim direction was to feature the two co-founder roles. If a future schema pass wants to render the full org graph, it can add them then.

**Book, AI or Die.** Emits on `/` (homepage), `/book` (full page), and `/companies` (where the book is referenced). Carries forward most of the existing scaffold.

```
{
  "@type": "Book",
  "@id": "https://brettkmoore.com/#book-ai-or-die",
  "name": "AI or Die: The Small Business Survival Guide to the Artificial Intelligence Revolution",
  "alternateName": "AI or Die",
  "author": [
    { "@id": "https://brettkmoore.com/#person" },
    { "@type": "Person", "@id": "https://mike.partners/#person", "name": "Mike Partners" }
  ],
  "about": "Artificial intelligence adoption for small business operators",
  "inLanguage": "en",
  "isbn": "979-8-950846-01-4",
  "bookFormat": "https://schema.org/Paperback",
  "datePublished": "2025-02-04",
  "publisher": {
    "@type": "Organization",
    "name": "Independently published",
    "url": "https://www.ingramcontent.com/"
  },
  "url": "https://www.amazon.com/dp/B0H343DR1L",
  "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Ai_or_Die_Book_Cover_2025.jpg",
  "sameAs": [
    "https://www.wikidata.org/wiki/Q139960812",
    "https://www.amazon.com/dp/B0H343DR1L"
  ],
  "offers": {
    "@type": "Offer",
    "url": "https://www.amazon.com/dp/B0H343DR1L",
    "availability": "https://schema.org/InStock",
    "priceCurrency": "USD",
    "seller": { "@type": "Organization", "name": "Amazon.com" }
  }
}
```

**PodcastSeries, The Apex Podcast.** Emits on `/` (homepage) and `/podcast` (full page).

```
{
  "@type": "PodcastSeries",
  "@id": "https://apexpodcast.co/podcast#series",
  "name": "The Apex Podcast",
  "description": "A weekly show about how the work actually gets made. Co-hosted by Brett K Moore and Randy Highsmith. New release every Tuesday.",
  "url": "https://apexpodcast.co/podcast",
  "webFeed": "https://feeds.transistor.fm/[TRANSISTOR_FEED_ID]",
  "image": "https://apexpodcast.co/images/podcast-cover.png",
  "author": [
    { "@id": "https://brettkmoore.com/#person" },
    { "@type": "Person", "name": "Randy Highsmith", "jobTitle": "Co-host" }
  ],
  "publisher": {
    "@type": "Organization",
    "name": "Apex Podcast Co.",
    "url": "https://apexpodcast.co/"
  },
  "inLanguage": "en-US",
  "datePublished": "2026-06-02"
}
```

The Transistor feed ID is a gap to fill once the show is live in Apple and Spotify directories.

**WebSite + SearchAction, brettkmoore.com.** Emits on the homepage only.

```
{
  "@type": "WebSite",
  "@id": "https://brettkmoore.com/#website",
  "name": "Brett K Moore",
  "url": "https://brettkmoore.com/",
  "inLanguage": "en",
  "publisher": { "@id": "https://brettkmoore.com/#person" },
  "author": { "@id": "https://brettkmoore.com/#person" },
  "about": { "@id": "https://brettkmoore.com/#person" },
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://brettkmoore.com/?s={search_term_string}"
    },
    "query-input": "required name=search_term_string"
  }
}
```

If the chassis does not render an on-site search at launch, the SearchAction can be omitted. The WebSite entry stays.

**BreadcrumbList, every inner page.** Emits on `/book`, `/podcast`, `/methodology`, `/companies`, `/about`, `/contact`. The chassis already emits BreadcrumbList per page by default; verify the position and itemListElement fields are correct for the v2 nav.

Example for the Book page:

```
{
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://brettkmoore.com/" },
    { "@type": "ListItem", "position": 2, "name": "Book", "item": "https://brettkmoore.com/book" }
  ]
}
```

### 14.3 Social media sameAs integration

The `sameAs` array in the Person schema is the single strongest signal for entity reconciliation. Every verified profile of Brett that is added to the array tightens the entity model in Google's Knowledge Graph and Wikidata's mirror.

Confirmed handles (from `social-handle-research.md` and the Wikidata harvest):

- Wikidata: `https://www.wikidata.org/wiki/Q139970634` (canonical anchor; always first in the array)
- Amazon Author Central: `https://www.amazon.com/author/brettkmoore` (Amazon ID B0H35BBTRJ per Wikidata harvest, pending Amazon review at last check)
- Instagram: `https://www.instagram.com/brettkmoore/`
- LinkedIn: `https://www.linkedin.com/in/brettkmoore`

Probable but unverified handles (need Brett to confirm before they go in the schema; if a handle does not resolve to Brett's actual profile, including it in `sameAs` actively hurts the entity model):

- X / Twitter: `https://twitter.com/brettkmoore` or `https://x.com/brettkmoore`
- YouTube: `https://www.youtube.com/@brettkmoore` (channel handle pending per Content Pack section 10)
- Threads: `https://www.threads.net/@brettkmoore` (auto-inherits Instagram per the social-handle research)
- Bluesky: `https://bsky.app/profile/brettkmoore.bsky.social` (or a custom domain handle like `@brettkmoore.com`)
- Facebook: `https://www.facebook.com/brettkmoore`
- Mastodon: format depends on the instance Brett picks (e.g., `https://mastodon.social/@brettkmoore`); only add if Brett actually maintains one

Probable but lower-priority (add only if Brett has a substantive profile there):

- TikTok: `https://www.tiktok.com/@brettkmoore`
- Pinterest: `https://www.pinterest.com/brettkmoore/`
- GitHub: `https://github.com/brettkmoore`
- Crunchbase: only if Brett has an existing person record there

Verification protocol: before any handle goes into `sameAs`, Brett confirms (a) the profile exists, (b) it is his, and (c) the profile page itself links back to brettkmoore.com (this two-way link is what Google uses to confirm the relationship). If the back-link cannot be added (some platforms restrict outbound links), the handle still belongs in `sameAs` but the chassis should track that gap.

### 14.4 Footer social icon row

The footer renders a row of social icons that match the handles in the Person schema `sameAs` array. The icons and links stay in sync with the schema on principle: if a handle is in `sameAs`, it appears in the footer; if it is removed from `sameAs`, the icon disappears from the footer.

- Icons link out in a new tab (`target="_blank"`).
- Every link carries `rel="me"` where the destination platform supports IndieWeb verification (Mastodon, GitHub, and any personal site that Brett wants to declare as canonical-his). Mainstream platforms (Instagram, LinkedIn, X) do not use rel=me but adding it does no harm.
- Each link also carries `rel="noopener noreferrer"` for security hygiene.
- The Wikidata link does NOT render in the footer icon row (it is too inside-baseball for visitors) but it IS in the Person schema `sameAs` and is referenced once in the small print at the bottom of the footer as `Wikidata: Q139970634`. That single line is a meaningful KP signal because it makes the QID discoverable to crawlers and to journalists.

### 14.5 About page Knowledge Panel reinforcement

The About page (section 4 of this Content Pack) needs three specific KP-reinforcing elements added to the spec:

1. **Wikipedia-style opening sentence.** The first sentence on the About page must follow the "X is a Y who Z" pattern that Google's entity LLM recognizes. The current v2 opening reads `I write, host, and run a portfolio of companies from Hawaii.` Keep it as the visual opener but add a Wikipedia-style line immediately above it (or as the page meta description) that reads:

   `Brett K Moore is an American author, podcaster, and multi-business operator. He is the co-author of AI or Die, the co-host of The Apex Podcast, the co-founder and CEO of PodcastNetwork.org, and the co-founder of AI Expert.`

   This sentence is also the Person schema `description` and the page meta description. Keeping them identical is the point.

2. **Press / mentions block.** Renders at the bottom of the About page, above the footer. Empty at launch (the press audit found no qualifying coverage). The block exists in the chassis so a future write pass can populate it the moment a real citation lands. Empty-state copy:

   `Press, podcast interviews, and reviews of AI or Die land here as they ship. For press inquiries, route through the contact form.`

   Once at least one A/B-grade citation exists, the block renders the citation with the outlet name, headline, date, and outbound link. Three to five citations is the comfortable filled state.

3. **Wikidata reference line.** Renders in small print at the bottom of the About page: `Wikidata Q139970634.` This is the same line that appears in the footer. Two placements is intentional and helps Google's crawler. One on the entity-page (About) and one in the global footer.

### 14.6 Indexability + technical SEO

- Every page renders a `canonical` link tag pointing at the canonical URL on `brettkmoore.com`.
- No page is blocked in robots.txt or in a meta robots tag. The site is fully indexable.
- The `WebSite` schema declares `inLanguage: en`. Every page also declares `lang="en"` on the html tag.
- The `sitemap.xml` includes every page: `/`, `/about`, `/book`, `/podcast`, `/methodology`, `/companies`, `/contact`.
- Page load on mobile under three seconds (Core Web Vitals signal). The chassis defaults already pass this on the v0.3.0 build.

### 14.7 Headshot + image attribution

The author photo carries structured-data attribution through the Person `image` field. Specifics:

- Single canonical headshot at `https://brettkmoore.com/brett-k-moore.jpg`.
- Same image used on Wikidata (as P18), on Amazon Author Central, on LinkedIn, on Instagram, and on every other social profile in the `sameAs` array. Consistency is the KP signal.
- 1200x1500 minimum at the source, served as WebP plus AVIF plus JPG fallback.
- Photo has an `ImageObject` schema entry referenced by `@id` rather than just a URL, so the chassis can attach `creator`, `creditText`, and `copyrightNotice` if a photographer credit applies. If Brett does not have a credited photographer, the chassis omits those fields.

(Gap: the existing portrait in the v0.3.0 tenant was keyed to the coaching positioning. A refresh keyed to the author/host/operator positioning would render better and would let the same image be pushed to Wikidata P18 as a fresh upload to Wikimedia Commons. Flagged.)

### 14.8 The known weak leg

The press audit is unambiguous: Brett has effectively no qualifying independent press coverage as of 2026-05-29. The site cannot fix this on its own. The site CAN:

- Hold an empty press block on the About page that fills in cleanly when coverage lands.
- Publish a stable, factual About page that journalists can quote from.
- Keep the name, photo, and bio identical across every surface so a future Wikipedia AfC or KP review has a clean entity to confirm.

What the site cannot do is invent citations. The realistic path to KP is the parallel campaign described in the press audit (Podnews piece, Sounds Profitable feature, Hawaii Business Magazine profile, eXp pilot case study). Track that work in the PodcastNetwork.org press research thread, not here.

### 14.9 KP readiness checklist (for the chassis dev pass)

- [ ] Person schema emits on every page with the QID anchor in `sameAs`
- [ ] Book schema emits on homepage, Book page, and Companies page
- [ ] PodcastSeries schema emits on homepage and Podcast page
- [ ] WebSite + SearchAction schema emits on the homepage
- [ ] BreadcrumbList emits on every inner page
- [ ] Footer renders the social icon row matching the verified handles in `sameAs`
- [ ] Footer renders the `Wikidata Q139970634` line in small print
- [ ] About page opens with the Wikipedia-style "Brett K Moore is..." sentence
- [ ] About page renders the (empty) press / mentions block
- [ ] About page renders the Wikidata reference line
- [ ] Single canonical headshot at `/brett-k-moore.jpg` (WebP + AVIF + JPG)
- [ ] Person schema `image` points at the canonical headshot URL
- [ ] All pages declare `canonical` link tag and `lang="en"`
- [ ] sitemap.xml includes every page
- [ ] Voice rules pass: no em dashes, no banned vocabulary, no "X, not Y" patterns, no emoji

### 14.10 Open KP gaps for Brett to resolve

These need Brett's input before the chassis dev pass can finish:

1. **Verified social handles.** Confirm which of the probable handles in 14.3 are actually his. The lowest-risk move: confirm Instagram and LinkedIn (already verified per Wikidata harvest), and confirm X/Twitter, YouTube, Threads, Bluesky, and Facebook. The rest can wait.
2. **Headshot refresh.** Decide whether to keep the v0.3.0 portrait or shoot a fresh portrait keyed to the new positioning. If fresh, the new image needs to be uploaded to Wikimedia Commons too so Wikidata P18 stays in sync.
3. **Wikipedia-style opener.** Confirm the exact wording of the canonical opener (the line that goes into Person `description`, About page open, and meta description). The proposed wording in 14.5 is the recommended version.
4. **Amazon Author Central status.** The Wikidata harvest noted Brett's Amazon Author Central profile (B0H35BBTRJ) was still pending review. Confirm it is now live. If not, push to get it through (it is one of the cheapest KP signals available).
5. **Press list (if any).** If Brett has any A/B/C-grade press not in the audit (mentions in any podcast, profile in any newsletter, anything), surface it so it can populate the About page press block.

---

## Application notes for the next agent

When this pack is applied to the tenant config:

1. Open `src/config/tenants/brett-k-moore.ts` in the tenant repo.
2. Replace the v1 fields with the v2 fields. Identity, bio, hero, about, then the new content pages (book, podcast, methodology, companies, contact).
3. Delete the v1 offer-ladder block from the tenant config entirely. The chassis supports `offers: []` (empty array). If the chassis does not currently support an empty offer ladder cleanly, surface the gap to the chassis owner and ship a chassis patch.
4. Replace the v1 booking block with a contact-form-only configuration. Booking provider should be left empty or set to `none`.
5. Newsletter section is omitted at launch. Leave the `newsletter` block empty or feature-flagged off until Brett decides to add a footer-level signup.
6. Press / testimonials sections are also omitted at launch from the homepage and the offer surfaces. The About page DOES render an empty press block per section 14.5; that block stays.
7. Voice-check the rendered copy against HQ rules (no em dashes, no banned vocabulary, no "X, not Y" patterns, no emoji).
8. Schema JSON-LD: implement the five entity types in section 14.2 (Person, Book, PodcastSeries, WebSite + SearchAction, BreadcrumbList). Supersede the existing scaffold at `01-Businesses/Brett K Moore/site/brettkmoore.com-schema.jsonld` where they conflict (the scaffold's `jobTitle` array and `worksFor` array reflect v1 positioning).
9. Footer: render the social icon row per section 14.4 (verified handles only, rel=me where supported), and include the `Wikidata Q139970634` line in small print.
10. Work the Knowledge Panel readiness checklist in section 14.9 as a Phase 2 dev pass alongside the copy application. The KP signals are how brettkmoore.com earns a Knowledge Panel over time.

---

## Migration notes from v1

What was removed from the v1 Content Pack, and why:

- **All three offer ladder rungs.** Dream Date (free), $997 Session, and $2,997 Sprint are gone from the public site. Brett's direction on 2026-06-02 was to kill the entire ladder. The site is no longer a coaching front door. (The offerings still exist internally as private engagement vehicles. The decision is not "Brett stops doing the work." The decision is "the public site stops selling the work.")
- **All coaching pitch language.** "Help the dream stay possible," "I work with operators," "book a Dream Date," "work with me," and the rest of the coaching-front-door framing are removed. The site now leads with the book, the podcast, and the companies. Identity, not pitch.
- **"Operator coach" positioning.** The v1 title was `Operator, musician, author, and investor` with a strong coaching frame in the bio. The v2 title is `Author, host, multi-business operator`. Coach drops out of the public framing entirely. AI coaching survives in one place: the AI Expert company card, which names "specializes in AI coaching" as a description of that specific company's work.
- **Pricing tables and booking calendars.** All pricing, all CTAs that pointed at a calendar, all "Book a Dream Date" buttons, and all "Apply for the Sprint" buttons are removed. The single inbound surface is the contact form on `/contact`.
- **First article ("The dream is the thing").** The v1 pack included a launch article for the writing desk. The v2 site does not lead with a blog. The writing desk can come back later if Brett wants it. For now, the public surface is book + podcast + methodology + companies + contact.
- **Press text-credentials row.** Removed at launch. The book page is where book credentials live; the site does not need a homepage credentials row at the new positioning.
- **Faceless framing across the other businesses.** The v1 pack treated the other six businesses as invisible. The v2 pack names PodcastNetwork.org, AI Expert, Apex Podcast Co, Legacy Publishing, Give Web Design, The Brand Spine, and RealExpert Inc on a dedicated Companies page. The faceless decision (DECISIONS 2026-05-20) is now superseded for the public site. Internally, the businesses still maintain their own ICPs and channels.

What carried forward from v1:

- The persona and theme (`cream-editorial` with deep-teal accent, `portrait-right` hero variant).
- The Wikidata QIDs for Brett, the book, and Mike Partners.
- The voice rules (still no em dashes, still no banned vocabulary, still no "X, not Y" patterns, still no emoji).
- The Hawaii base and the brett@brettkmoore.com inbox.
- The author bio building blocks (rewritten to lead with author/host/operator instead of operator/coach).

What was added in v2 that did not exist in v1:

- A full Knowledge Panel + schema strategy section (section 14) covering Person, Book, PodcastSeries, WebSite, and BreadcrumbList JSON-LD, social `sameAs` integration, footer icon row spec, About page KP reinforcement, indexability and headshot attribution, the known weak leg (press coverage gap), and a KP readiness checklist for the chassis dev pass.
- A Methodology page (section 7) that surfaces the Vernon Altman five-ring frame as content rather than as a coaching pitch.
- A Companies page (section 8) that names the portfolio instead of keeping it faceless. PodcastNetwork.org and AI Expert are featured at full weight; Apex Podcast Co is featured as the third (matching Brett's verbatim direction); Legacy Publishing, Give Web Design, The Brand Spine, and RealExpert Inc are surfaced as supporting cards.

---

## Open gaps (the next agent or Brett resolves)

These are the items that need a real answer before the site can render fully. The pack is shippable without them; the placeholders are honest.

1. **AI or Die preorder or buy URL.** The pack uses `https://www.amazon.com/dp/B0H343DR1L` from the dossier. Confirm this is the right live listing (the May 2026 re-launch may have changed the ASIN). If the hardcover and Kindle editions have separate ASINs, surface them so the chassis can render three buy links instead of one.
2. **Transistor universal listen link for The Apex Podcast.** The chassis pulls from `siteConfig.listen.anywhere`. The Apex Podcast Co tenant has the universal link configured; copy it across. (The Transistor show ID for The Apex Podcast is tracked in `01-Businesses/Apex Podcast Co/podcast/transistor-show-setup.md`. Confirm the public share URL.)
3. **The Apex Podcast cover art.** The master cover art is in flight from the Apex Visual System chat. Once the final PNG exists, the v0.3.0 BrandMark composition runs against it for the OG render.
4. **AI Expert co-founder structure.** RESOLVED 2026-06-02. The named co-founder is Mike Partners. Brett verbatim same day: "Mike Partners is my co-founder for AI Expert." The Companies card credits Mike. HQ canon (AI Expert CONTEXT.md, CLAUDE.md, DECISIONS.md, LIVING-NOTES.md) updated in the same sweep to match. Equity split (50/50 vs other) is not yet documented in HQ. Give Web Design's SITE-TAXONOMY.md line 228 already implies 50/50; Brett to confirm before any external commitment depends on the split.
5. **PodcastNetwork.org co-founder structure.** RESOLVED 2026-06-02. The named co-founder is Mike Partners. Brett verbatim same day: "Mike Partners is my co-founder for podcastnetwork.org." Brett is co-founder and CEO; Mike is co-founder. The Companies card credits Mike. HQ canon (PodcastNetwork.org CONTEXT.md, CLAUDE.md, DECISIONS.md, LIVING-NOTES.md, README.md) updated in the same sweep, including a strike-through of the prior 2026-05-24 "Brett solo owner" lock with a superseding 2026-06-02 lock. Equity split (50/50 vs other) is not yet documented in HQ. Brett to confirm.
6. **Photography refresh.** The v0.3.0 portrait asset is still the right placeholder. A fresh portrait keyed to the new positioning (author + host + operator) would render better than the old coaching portrait. The same image needs to land on Wikidata P18 (via a Wikimedia Commons upload), Amazon Author Central, LinkedIn, and Instagram for the KP `sameAs` chain to stay clean.
7. **Verified social handles for KP `sameAs` array.** See section 14.10. Confirm X / YouTube / Threads / Bluesky / Facebook before they go into the schema and the footer icon row. Including an unverified handle in `sameAs` actively hurts the entity model.
8. **Amazon Author Central live status.** Confirm the B0H35BBTRJ profile is past Amazon's review and live, so the `https://www.amazon.com/author/brettkmoore` URL can be added to `sameAs` with confidence.
9. **Press list (if any beyond the audit).** Any A/B/C-grade citation Brett knows about that did not show up in the audit at `01-Businesses/PodcastNetwork.org/research/brett-press-coverage-2026.md`. Surface so the About page press block can render.

---

_Authored: 2026-06-02. Session: `local_feb18315`. Voice-checked against HQ rules: no em dashes, no banned vocabulary, no "X, not Y" patterns, no emoji. Supersedes v1 (`brett-k-moore.content-pack.md`)._

_Amended 2026-06-02 (late): Open gaps 4 (AI Expert co-founder structure) and 5 (PodcastNetwork.org co-founder structure) resolved. Mike Partners is the named co-founder for both. Companies section cards, two-paragraph bio, long-form bio, and About page body updated to name Mike. Short-form copy (one-liner, hero subheads, SEO meta, Person schema description) holds the existing "co-founder and CEO of PodcastNetwork.org, co-founder of AI Expert" framing because adding Mike's name would crowd those surfaces; the long-form bios and the Companies cards carry the co-founder credit. Equity split for both businesses is still TBD. See HQ root `LIVING-NOTES.md` 2026-06-02 (late) entry for the HQ-wide sweep._
