import { Reveal } from "./Reveal";
import { hero, tagline } from "@/lib/content";

export function Hero() {
  return (
    <section id="top" className="relative px-6 pt-36 pb-24 lg:px-10 lg:pt-48 lg:pb-32">
      <div className="mx-auto max-w-4xl">
        {/* the tagline, once */}
        <Reveal as="div">
          <p className="eyebrow">{tagline}</p>
        </Reveal>

        {/* the name */}
        <Reveal delay={0.08}>
          <h1 className="font-display mt-7 text-balance text-[clamp(3rem,9vw,5.75rem)] font-medium italic leading-[1.02] tracking-[-0.015em] text-ink">
            Brett K Moore<span className="not-italic text-accent">.</span>
          </h1>
        </Reveal>

        {/* one positioning line */}
        <Reveal delay={0.16}>
          <p className="mt-8 max-w-xl text-pretty text-lg leading-relaxed text-ink-soft sm:text-xl">
            {hero.positioning}
          </p>
        </Reveal>

        {/* hairline rule */}
        <Reveal delay={0.24}>
          <hr className="mt-12 border-line" />
        </Reveal>

        {/* the bio, three factual sentences */}
        <Reveal delay={0.3}>
          <p className="mt-12 max-w-2xl text-pretty text-base leading-[1.8] text-ink-soft/90 sm:text-[1.05rem]">
            {hero.bio.join(" ")}
          </p>
        </Reveal>

        {/* primary + secondary actions */}
        <Reveal delay={0.38}>
          <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a
              href="#letter"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-base font-semibold text-paper transition-colors hover:bg-ink-soft"
            >
              Subscribe to Brett&rsquo;s Letter
              <span
                aria-hidden
                className="transition-transform group-hover:translate-x-0.5"
              >
                &rarr;
              </span>
            </a>
            <a
              href="#work"
              className="text-base font-medium text-ink-soft underline decoration-line decoration-1 underline-offset-[6px] transition-colors hover:text-accent-deep hover:decoration-accent-deep"
            >
              See the work
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
