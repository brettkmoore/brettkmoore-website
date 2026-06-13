// Single source of truth for every line of copy and every link on the site.
// Copy is drawn from the canonical Content Pack v2 and HQ canon (2026-06-12).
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

// The tagline. Lands exactly once on the page, as the hero eyebrow.
export const tagline = "Author. Host. Operator.";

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
    cta: { label: "Read it on Amazon", href: "https://www.amazon.com/dp/B0H343DR1L" },
    external: true,
  },
  {
    kind: "Podcast",
    title: "The Apex Podcast",
    subtitle:
      "A weekly show about how the work actually gets made. Co-hosted with Randy Highsmith. New release every Tuesday.",
    cta: { label: "Listen to the show", href: "https://apexpodcast.co" },
    external: true,
  },
  {
    kind: "Field notes",
    title: "The five-stage frame",
    subtitle:
      "Vision, Strategy, Planning, Execution, Tracking, with Dream at the center. I learned it from Vernon Altman. It runs underneath everything I build.",
    cta: { label: "How I think", href: "#methodology" },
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
  body: string;
  href?: string;
};

// The current seven-business portfolio per HQ canon (2026-06-12).
export const companies: Company[] = [
  {
    name: "PodcastNetwork.org",
    role: "Co-founder and CEO",
    body: "Builds and operates private podcast networks inside large organizations.",
    href: "https://podcastnetwork.org",
  },
  {
    name: "AI Expert",
    role: "Co-founder",
    body: "The firm for the AI age. We architect AI-native businesses end to end, model-agnostic.",
    href: "https://aiexpert.org",
  },
  {
    name: "Apex Podcast Co",
    role: "Co-owner and co-host",
    body: "Boutique podcast production for SaaS founders and operators. Five shows at a time.",
    href: "https://apexpodcast.co",
  },
  {
    name: "Legacy Publishing",
    role: "Founder",
    body: "Elite traditional publishing, application only. Full production from manuscript to launch.",
  },
  {
    name: "BB Agent Products",
    role: "Co-founder",
    body: "An AI-native operator stack for real estate agents, built for the price of a software subscription.",
  },
  {
    name: "Pentatype",
    role: "Co-founder",
    body: "The communication assessment. Five archetypes, one shared language for how people work.",
    href: "https://pentatype.com",
  },
  {
    name: "The Brand Spine",
    role: "Founder",
    body: "Positioning, identity, and voice systems for operators who need a foundation first.",
  },
];

export const companiesIntro =
  "Seven companies across podcasting, AI consulting, publishing, and brand systems.";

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
