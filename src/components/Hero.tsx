import { Portrait } from "./Portrait";
import { Reveal } from "./Reveal";
import { identity } from "@/lib/content";

const promiseWords = ["Author.", "Host.", "Operator."];

export function Hero() {
  return (
    <section id="top" className="relative px-6 pt-32 pb-16 lg:px-10 lg:pt-40">
      <div className="mx-auto max-w-6xl">
        {/* eyebrow */}
        <Reveal as="div">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-caption">
            Hawaii · 21.3°N
          </p>
        </Reveal>

        {/* portrait + identity statement */}
        <div className="mt-10 flex flex-col gap-10 sm:flex-row sm:items-center sm:gap-12">
          <Reveal delay={0.08} className="w-44 shrink-0 sm:w-56 lg:w-64">
            <Portrait />
          </Reveal>
          <Reveal delay={0.16} className="max-w-2xl">
            <p className="font-display text-pretty text-[1.45rem] font-light italic leading-snug text-ink-soft sm:text-[1.7rem] lg:text-[2rem]">
              {identity.lines.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </p>
          </Reveal>
        </div>

        {/* the brand promise, repeated three times, massive */}
        <div className="mt-14 lg:mt-20" aria-label="Author. Host. Operator.">
          {[0, 1, 2].map((row) => (
            <Reveal key={row} delay={0.24 + row * 0.07}>
              <h1
                aria-hidden={row !== 0}
                className="font-display whitespace-nowrap font-black italic leading-[0.96] tracking-[-0.02em] text-ink text-[clamp(1.9rem,8vw,6rem)]"
              >
                {promiseWords.map((w) => (
                  <span key={w}>
                    {w.slice(0, -1)}
                    <span className="text-sage">.</span>{" "}
                  </span>
                ))}
              </h1>
            </Reveal>
          ))}
        </div>

        {/* subscribe CTA + secondary */}
        <Reveal delay={0.5}>
          <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href="#letter"
              className="group inline-flex items-center gap-2 rounded-full bg-sage px-7 py-3.5 text-base font-semibold text-paper transition-colors hover:bg-sage-deep"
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
              className="text-base font-medium text-ink-soft underline decoration-stone/60 decoration-1 underline-offset-[6px] transition-colors hover:text-sage hover:decoration-sage"
            >
              See the work
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
