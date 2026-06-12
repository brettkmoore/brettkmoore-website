import { site } from "@/lib/content";

// Five-entity JSON-LD graph per Content Pack v2 section 14 (Knowledge Panel
// strategy). sameAs carries only verified handles. Including an unverified
// handle would actively hurt entity reconciliation, so X and YouTube are held
// out of the graph until Brett confirms them (they still render in the footer).
const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: "Brett K Moore",
      alternateName: ["Brett Moore", "Brett K. Moore", "Brett Kenneth Moore"],
      description:
        "Brett K Moore is an American author, podcaster, and multi-business operator. He is the co-author of AI or Die, the co-host of The Apex Podcast, the co-founder and CEO of PodcastNetwork.org, and the co-founder of AI Expert.",
      url: `${site.url}/`,
      image: `${site.url}/brett-k-moore.jpg`,
      jobTitle: ["Author", "Podcast Host", "CEO", "Co-founder"],
      knowsAbout: [
        "Artificial Intelligence",
        "AI Adoption Strategy",
        "Podcasting",
        "Network-as-a-Service",
        "Book Publishing",
        "Small Business Strategy",
      ],
      homeLocation: { "@type": "Place", name: "Hawaii, United States" },
      nationality: { "@type": "Country", name: "United States" },
      sameAs: [
        "https://www.wikidata.org/wiki/Q139970634",
        "https://www.instagram.com/brettkmoore/",
        "https://www.linkedin.com/in/brettkmoore",
      ],
      author: [{ "@id": `${site.url}/#book-ai-or-die` }],
      worksFor: [
        {
          "@type": "Organization",
          "@id": "https://podcastnetwork.org/#org",
          name: "PodcastNetwork.org",
          url: "https://podcastnetwork.org/",
        },
        {
          "@type": "Organization",
          "@id": "https://aiexpert.org/#org",
          name: "AI Expert",
          url: "https://aiexpert.org/",
        },
      ],
      performerIn: {
        "@type": "PodcastSeries",
        "@id": "https://apexpodcast.co/podcast#series",
      },
    },
    {
      "@type": "Book",
      "@id": `${site.url}/#book-ai-or-die`,
      name: "AI or Die: The Small Business Survival Guide to the Artificial Intelligence Revolution",
      alternateName: "AI or Die",
      author: [
        { "@id": `${site.url}/#person` },
        { "@type": "Person", name: "Mike Partners" },
      ],
      about: "Artificial intelligence adoption for small business operators",
      inLanguage: "en",
      isbn: "979-8-950846-01-4",
      bookFormat: "https://schema.org/Paperback",
      datePublished: "2025-02-04",
      url: "https://www.amazon.com/dp/B0H343DR1L",
      sameAs: [
        "https://www.wikidata.org/wiki/Q139960812",
        "https://www.amazon.com/dp/B0H343DR1L",
      ],
      offers: {
        "@type": "Offer",
        url: "https://www.amazon.com/dp/B0H343DR1L",
        availability: "https://schema.org/InStock",
        priceCurrency: "USD",
        seller: { "@type": "Organization", name: "Amazon.com" },
      },
    },
    {
      "@type": "PodcastSeries",
      "@id": "https://apexpodcast.co/podcast#series",
      name: "The Apex Podcast",
      description:
        "A weekly show about how the work actually gets made. Co-hosted by Brett K Moore and Randy Highsmith. New release every Tuesday.",
      url: "https://apexpodcast.co",
      author: [
        { "@id": `${site.url}/#person` },
        { "@type": "Person", name: "Randy Highsmith", jobTitle: "Co-host" },
      ],
      publisher: {
        "@type": "Organization",
        name: "Apex Podcast Co.",
        url: "https://apexpodcast.co/",
      },
      inLanguage: "en-US",
      datePublished: "2026-06-02",
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      name: "Brett K Moore",
      url: `${site.url}/`,
      inLanguage: "en",
      publisher: { "@id": `${site.url}/#person` },
      author: { "@id": `${site.url}/#person` },
      about: { "@id": `${site.url}/#person` },
    },
  ],
};

export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
