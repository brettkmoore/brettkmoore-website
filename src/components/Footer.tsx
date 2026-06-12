import { site, socials } from "@/lib/content";
import { Wordmark } from "./Wordmark";
import { icons } from "./SocialIcons";

const footerNav = [
  {
    heading: "The work",
    links: [
      { label: "AI or Die", href: "https://www.amazon.com/dp/B0H343DR1L", external: true },
      { label: "The Apex Podcast", href: "https://apexpodcast.co", external: true },
      { label: "How I think", href: "#methodology", external: false },
      { label: "Companies", href: "#companies", external: false },
    ],
  },
  {
    heading: "Connect",
    links: [
      { label: "Get in touch", href: `mailto:${site.email}`, external: false },
      { label: "Brett's Letter", href: "#letter", external: false },
    ],
  },
];

export function Footer() {
  // Platforms that support IndieWeb rel=me verification get it; others do not,
  // and adding it elsewhere does no harm.
  const relMe = new Set(["YouTube"]);

  return (
    <footer className="relative border-t border-stone/30 px-6 pb-12 pt-16 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
          <div className="max-w-sm">
            <Wordmark className="text-2xl" />
            <p className="font-mono mt-5 text-xs uppercase tracking-[0.2em] text-caption">
              Hawaii. Author. Host. Operator.
            </p>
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
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/12 text-ink-soft transition-colors hover:border-sage hover:text-sage"
                  >
                    {Icon ? <Icon className="h-[18px] w-[18px]" /> : s.label}
                  </a>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:gap-16">
            {footerNav.map((col) => (
              <div key={col.heading}>
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-sage-deep">
                  {col.heading}
                </h3>
                <ul className="mt-4 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        {...(l.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="text-sm text-ink-soft/85 transition-colors hover:text-sage"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-stone/25 pt-6 text-xs text-caption sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} Brett K Moore. Built in Hawaii.
          </p>
          <p className="font-mono tracking-wide">
            <a
              href={`https://www.wikidata.org/wiki/${site.wikidataQID}`}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-sage"
            >
              Wikidata {site.wikidataQID}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
