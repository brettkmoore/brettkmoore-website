// Single source of truth for every line of copy and every link on the site.
// Copy is drawn from the canonical Content Pack v2 and HQ canon (2026-06-14).
// Voice rules: no em dashes, no banned vocabulary, no "X, not Y" patterns, no emoji.

export const site = {
  name: "Brett K Moore",
  domain: "brettkmoore.com",
  url: "https://brettkmoore.com",
  email: "brett@brettkmoore.com",
  base: "Hawaii",
  title: "Brett K Moore, author of AI or Die, host of The Apex Podcast",
  description:
    "Brett K Moore is the co-author of AI or Die, the co-host of The Apex Podcast, the co-founder and CEO of PodcastNetwork.org, and the co-founder of AI Expert.",
  wikidataQID: "Q139970634",
};

// The tagline. Lands exactly once on the home hero, as the eyebrow.
export const tagline = "Author. Host. Operator.";

// Primary navigation. Routed pages, not in-page anchors.
export const nav = [
  { label: "About", href: "/about" },
  { label: "Book", href: "/book" },
  { label: "Podcast", href: "/podcast" },
  { label: "Companies", href: "/businesses" },
  { label: "Writing", href: "/journal" },
];

export const hero = {
  // One-line positioning under the name. Plain, factual, sans-serif.
  positioning: "I write about AI, host a weekly show, and build companies.",
  // The bio block. Three factual sentences, no lifestyle framing.
  bio: [
    "I co-authored AI or Die with Mike Partners.",
    "I co-host The Apex Podcast with Randy Highsmith.",
    "I co-founded PodcastNetwork.org, where I serve as CEO, and AI Expert.",
  ],
};

export const featured = [
  {
    kind: "Book",
    title: "AI or Die",
    subtitle:
      "The small business survival guide to the artificial intelligence revolution. Co-authored with Mike Partners.",
    cta: { label: "Read the book", href: "/book" },
    external: false,
  },
  {
    kind: "Podcast",
    title: "The Apex Podcast",
    subtitle:
      "A weekly show about how the work actually gets made. Co-hosted with Randy Highsmith. New release every Tuesday.",
    cta: { label: "Hear the show", href: "/podcast" },
    external: false,
  },
  {
    kind: "Field notes",
    title: "The five-stage frame",
    subtitle:
      "Vision, Strategy, Planning, Execution, Tracking, with Dream at the center. I learned it from Vernon Altman. It runs underneath everything I build.",
    cta: { label: "How I think", href: "/about#methodology" },
    external: false,
  },
];

export const methodology = {
  eyebrow: "How I think",
  title: "Five rings. Dream at the center.",
  body: [
    "I run on a five-stage frame I learned from Vernon Altman, the Bain and Company co-founder who mentored me. The five stages are Vision, Strategy, Planning, Execution, and Tracking. The order is not a waterfall. The shape is five concentric rings with Dream at the center, and every ring contains all five inside it.",
    "A ten-hour project is not two hours of dreaming, then strategy, then a plan, then execution. It is ten hours of progressively deeper passes through the same five stages, each one approaching the center from a new angle. The point is to hold the dream all the way through to the shipped output. The book, the podcast, and the companies are what the loop produced.",
  ],
  rings: ["Vision", "Strategy", "Planning", "Execution", "Tracking"],
};

export type Company = {
  name: string;
  role: string;
  partner: string;
  body: string;
  href?: string;
};

// The current seven-business portfolio per HQ canon (2026-06-14).
// `partner` names the co-founder credit shown on the Companies page.
export const companies: Company[] = [
  {
    name: "PodcastNetwork.org",
    role: "Co-founder and CEO",
    partner: "With Mike Partners",
    body: "Builds and operates private podcast networks inside large organizations.",
    href: "https://podcastnetwork.org",
  },
  {
    name: "AI Expert",
    role: "Co-founder",
    partner: "With Mike Partners",
    body: "The firm for the AI age. We architect AI-native businesses end to end, model-agnostic.",
    href: "https://aiexpert.org",
  },
  {
    name: "Apex Podcast Co",
    role: "Co-owner and co-host",
    partner: "With Randy Highsmith",
    body: "Boutique podcast production for SaaS founders and operators. Five shows at a time.",
    href: "https://apexpodcast.co",
  },
  {
    name: "Pentatype",
    role: "Co-founder",
    partner: "With Russ Laggan",
    body: "The communication assessment. Five archetypes, one shared language for how people work.",
    href: "https://pentatype.com",
  },
  {
    name: "BB Agent Products",
    role: "Co-founder",
    partner: "With Buddy Buck",
    body: "An AI-native operator stack for real estate agents, built for the price of a software subscription.",
  },
  {
    name: "Legacy Publishing",
    role: "Founder",
    partner: "Solo",
    body: "Elite traditional publishing, application only. Full production from manuscript to launch.",
  },
  {
    name: "The Brand Spine",
    role: "Founder",
    partner: "Solo",
    body: "Positioning, identity, and voice systems for operators who need a foundation first.",
  },
];

export const companiesIntro =
  "Seven companies across podcasting, AI consulting, publishing, and brand systems.";

// ---------------------------------------------------------------------------
// Page content. One object per routed page. Components read straight from here
// so the copy stays in one auditable place.
// ---------------------------------------------------------------------------

export const about = {
  eyebrow: "About",
  title: "I build companies in parallel and write about how.",
  lede: "I am an author, a podcaster, and a multi-business operator. I work out of Hawaii and I run seven companies at once, by design.",
  body: [
    "Three years ago Mike Partners and I sat on a call arguing about whether AI was going to change everything inside twenty-four months or just rearrange the furniture. We stopped arguing and wrote the book. AI or Die came out of that, and so did most of what I do now.",
    "I do not run one thing slowly. I run several things at the same pace, and I let them feed each other. The podcast sharpens the book. The book opens doors for the companies. The companies give the podcast something real to talk about. Run in parallel, the work compounds.",
    "I write from the operator's seat, not the analyst's bench. I have made payroll, shipped on deadline, and put my name on things I have to stand behind. That is the only vantage point I trust, and it is the one I write from.",
  ],
};

export const book = {
  eyebrow: "The book",
  title: "AI or Die",
  subtitle:
    "The small business survival guide to the artificial intelligence revolution.",
  byline: "Co-authored with Mike Partners.",
  thesis: "The cost of waiting is the business.",
  body: [
    "Every founder and operator we talked to in 2025 was asking the same three questions and getting answers from people who had never run a payroll. We wrote the book to answer them from the operator's seat.",
    "It is a plain guide to adopting AI in a small business without burning cash, hiring a research team, or betting the company on a single model. It is for the owner who knows the wave is real and wants to ride it instead of getting flattened by it.",
  ],
  qa: [
    {
      q: "Who is this book for?",
      a: "Founders and operators of small and mid-sized businesses who know AI matters and want a practical way in. No computer science degree required.",
    },
    {
      q: "Why write it with Mike Partners?",
      a: "Mike and I have been building together for years. We disagreed about the timeline, agreed about the stakes, and the argument made the book sharper than either of us would have written alone.",
    },
    {
      q: "What is the one line you want people to remember?",
      a: "The cost of waiting is the business. The companies that move first set the terms for everyone who moves later.",
    },
  ],
  // Buy links. Amazon is verified. Kindle and Bookshop are placeholders until
  // the canonical URLs are confirmed. TODO(brett): confirm Kindle + Bookshop.
  buy: [
    {
      label: "Read it on Amazon",
      href: "https://www.amazon.com/dp/B0H343DR1L",
      note: "Paperback and hardcover",
      external: true,
      primary: true,
    },
    {
      label: "Kindle edition",
      href: "https://www.amazon.com/dp/B0H343DR1L",
      note: "Digital",
      external: true,
      primary: false,
    },
  ],
};

export const podcast = {
  eyebrow: "The podcast",
  title: "The Apex Podcast",
  subtitle:
    "A weekly show about how the work actually gets made. Co-hosted with Randy Highsmith. New release every Tuesday.",
  body: [
    "Randy and I started the show because most business conversations skip the part that matters, which is the actual making. We talk to the people who ship: the founders, the operators, the builders who turn a plan into a thing that exists.",
    "The show runs under Apex Podcast Co, the production company Randy and I built for SaaS founders and operators. We take five shows at a time and treat each one like it is the only one.",
  ],
  // Listen links. Site link is live. Apple and Spotify are placeholders until
  // the show feed is published. TODO(brett): confirm Apple + Spotify URLs.
  listen: [
    {
      label: "Listen at apexpodcast.co",
      href: "https://apexpodcast.co",
      external: true,
      primary: true,
    },
  ],
  // TODO(brett): drop the live episode player embed here once the feed is up.
  embedNote: "Episode player coming as soon as the feed is live.",
};

export const businesses = {
  eyebrow: "Companies",
  title: "Where the work lives",
  lede: "Seven companies across podcasting, AI consulting, publishing, and brand systems. Some I run alone, most I build with a partner. Each one carries its own offers and its own audience. This page is the map, not the storefront.",
};

export const journal = {
  eyebrow: "Writing",
  title: "Field notes from inside the work",
  lede: "Notes on building companies in parallel, what the five-ring frame looks like in practice, and the operator version of the AI conversation.",
  // No posts published yet. The first letters go out through Brett's Letter.
  // TODO(brett): wire MDX post collection when the first essay is written.
  empty:
    "The first pieces are being written now. The fastest way to get them is Brett's Letter, below.",
  posts: [] as { title: string; date: string; href: string; excerpt: string }[],
};

export const contact = {
  eyebrow: "Contact",
  title: "Get in touch",
  lede: "The best way to reach me is email. I read it myself.",
  reasons: [
    "The book, a bulk order, or a foreword conversation.",
    "The podcast, as a guest or a topic worth covering.",
    "One of the companies, if there is a real fit.",
  ],
  note: "No calendar to book, no form to fill out. Send a short note and tell me what you are working on.",
};

export const newsletter = {
  name: "Brett's Letter",
  eyebrow: "The newsletter",
  pitch:
    "Notes from inside the work. How the companies get built in parallel, what the five-ring frame looks like in practice, and the operator version of the AI conversation. No pitch. One send when there is something worth sending.",
  cta: "Subscribe",
  placeholder: "you@example.com",
  success: "You're on the list. Watch your inbox for the first letter.",
};

export type SocialLink = {
  label: string;
  href: string;
  // verified means the handle is confirmed Brett's per the Content Pack / Wikidata harvest
  verified: boolean;
};

export const socials: SocialLink[] = [
  { label: "Instagram", href: "https://www.instagram.com/brettkmoore/", verified: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/brettkmoore", verified: true },
  { label: "YouTube", href: "https://www.youtube.com/@brettkmoore", verified: false },
  { label: "X", href: "https://x.com/brettkmoore", verified: false },
];

// Partner companies, surfaced in the footer. These are the businesses Brett
// builds with a named partner. Presented as partners, not as an affiliate
// pitch. TODO(brett): append affiliate UTM params when the program links land.
export type Partner = { label: string; href: string };
export const partners: Partner[] = [
  { label: "AI Expert", href: "https://aiexpert.org" },
  { label: "PodcastNetwork.org", href: "https://podcastnetwork.org" },
  { label: "Apex Podcast Co", href: "https://apexpodcast.co" },
  { label: "Pentatype", href: "https://pentatype.com" },
];
