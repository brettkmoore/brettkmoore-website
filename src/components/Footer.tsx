import Link from "next/link";
import { site, socials, partners } from "@/lib/content";
import { Wordmark } from "./Wordmark";
import { icons } from "./SocialIcons";

const footerNav = [
  {
    heading: "The work",
    links: [
      { label: "AI or Die", href: "/book", external: false },
      { label: "The Apex Podcast", href: "/podcast", external: false },
      { label: "Companies", href: "/businesses", external: false },
      { label: "Writing", href: "/journal", external: false },
    ],
  },
  {
    heading: "Connect",
    links: [
      { label: "About", href: "/about", external: false },
      { label: "Get in touch", href: "/contact", external: false },
      { label: "Brett's Letter", href: "/#letter", external: false },
    ],
  },
  {
    heading: "Partners",
    links: partners.map((p) => ({ label: p.label, href: p.href, external: true })),
  },
];

export function Footer() {
  // Platforms that support IndieWeb rel=me verification get it; others do not,
  // and adding it elsewhere does no harm.
  const relMe = new Set(["YouTube"]);

  return (
    <footer className="relative border-t border-line px-6 pb-12 pt-16 lg:px-10">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
          <div className="max-w-sm">
            <Link href="/" aria-label="Brett K Moore, home">
              <Wordmark className="text-2xl" />
            </Link>
            <div className="mt-6 flex items-center gap-3">
              {socials.map((s) => {
                const Icon = icons[s.label];
                const rel = ["noopener", "noreferrer"];
                if (relMe.has(s.label)) rel.push("me");
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel={rel.join(" ")}
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/12 text-ink-soft transition-colors hover:border-accent-deep hover:text-accent-deep"
                  >
                    {Icon ? <Icon className="h-[18px] w-[18px]" /> : s.label}
                  </a>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 sm:gap-14">
            {footerNav.map((col) => (
              <div key={col.heading}>
                <h3 className="eyebrow !text-[0.68rem]">{col.heading}</h3>
                <ul className="mt-4 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      {l.external ? (
                        <a
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-ink-soft/85 transition-colors hover:text-accent-deep"
                        >
                          {l.label}
                        </a>
                      ) : (
                        <Link
                          href={l.href}
                          className="text-sm text-ink-soft/85 transition-colors hover:text-accent-deep"
                        >
                          {l.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 text-xs text-caption sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} Brett K Moore. {site.base}.
          </p>
          <p>
            <a
              href={`https://www.wikidata.org/wiki/${site.wikidataQID}`}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-accent-deep"
            >
              Wikidata {site.wikidataQID}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
