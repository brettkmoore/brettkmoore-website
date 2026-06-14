import type { Metadata } from "next";
import { podcast } from "@/lib/content";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "The Apex Podcast",
  description:
    "The Apex Podcast, a weekly show about how the work actually gets made. Co-hosted by Brett K Moore and Randy Highsmith.",
  alternates: { canonical: "/podcast" },
};

export default function PodcastPage() {
  return (
    <main id="main" className="relative z-10">
      <PageHeader eyebrow={podcast.eyebrow} title={podcast.title} lede={podcast.subtitle}>
        <Reveal delay={0.24}>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            {podcast.listen.map((l) => (
              <a
                key={l.label}
                href={l.href}
                {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-base font-semibold text-paper transition-colors hover:bg-ink-soft"
              >
                {l.label}
                <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                  &rarr;
                </span>
              </a>
            ))}
          </div>
        </Reveal>
      </PageHeader>

      <section className="relative px-6 pb-16 lg:px-10 lg:pb-20">
        <div className="mx-auto max-w-2xl">
          <Reveal className="space-y-6 text-pretty text-base leading-[1.85] text-ink-soft/90 sm:text-[1.08rem]">
            {podcast.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Live episode player drops in here once the feed is published. */}
      <section className="relative border-t border-line bg-paper-deep/60 px-6 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="eyebrow">Episodes</p>
            <p className="font-display mx-auto mt-5 max-w-xl text-balance text-2xl font-medium italic leading-snug text-ink sm:text-[1.7rem]">
              {podcast.embedNote}
            </p>
            <p className="mt-6 text-sm text-caption">
              New release every Tuesday at{" "}
              <a
                href="https://apexpodcast.co"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-line underline-offset-4 transition-colors hover:text-accent-deep"
              >
                apexpodcast.co
              </a>
              .
            </p>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
