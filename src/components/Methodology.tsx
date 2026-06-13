import { methodology } from "@/lib/content";
import { Reveal } from "./Reveal";

export function Methodology() {
  return (
    <section
      id="methodology"
      className="relative scroll-mt-24 border-y border-line bg-paper-deep/60 px-6 py-24 lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <p className="eyebrow">{methodology.eyebrow}</p>
          <h2 className="font-display mt-5 max-w-2xl text-balance text-3xl font-medium italic leading-tight text-ink sm:text-4xl">
            {methodology.title}
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <Reveal delay={0.08} className="space-y-5 text-pretty text-base leading-[1.8] text-ink-soft/90 sm:text-[1.05rem]">
            {methodology.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </Reveal>

          {/* the five stages as a quiet numbered list */}
          <Reveal delay={0.16}>
            <ol className="border-t border-line">
              {methodology.rings.map((ring, i) => (
                <li
                  key={ring}
                  className="flex items-baseline gap-5 border-b border-line py-4"
                >
                  <span className="text-xs font-semibold tabular-nums text-caption">
                    0{i + 1}
                  </span>
                  <span className="font-display text-lg font-medium italic text-ink">
                    {ring}
                  </span>
                </li>
              ))}
              <li className="flex items-baseline gap-5 py-4">
                <span aria-hidden className="text-xs font-semibold text-accent">
                  &bull;
                </span>
                <span className="font-display text-lg font-medium italic text-accent-deep">
                  Dream, at the center
                </span>
              </li>
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
