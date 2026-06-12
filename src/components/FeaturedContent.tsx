import { featured } from "@/lib/content";
import { Reveal } from "./Reveal";

export function FeaturedContent() {
  return (
    <section id="work" className="relative scroll-mt-24 px-6 py-20 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex items-end justify-between gap-6 border-b border-stone/30 pb-6">
            <h2 className="font-display text-3xl font-black italic text-ink sm:text-4xl">
              What I&rsquo;m making
            </h2>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-caption">
              Now
            </span>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-stone/30 bg-stone/30 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((f, i) => (
            <Reveal
              key={f.title}
              delay={i * 0.08}
              className="group flex flex-col bg-paper p-8 transition-colors hover:bg-paper-deep lg:p-9"
            >
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-sage-deep">
                {f.kind}
              </span>
              <h3 className="font-display mt-5 text-balance text-[1.7rem] font-black italic leading-tight text-ink">
                {f.title}
              </h3>
              <p className="mt-4 flex-1 text-pretty text-[0.975rem] leading-relaxed text-ink-soft/85">
                {f.subtitle}
              </p>
              <a
                href={f.cta.href}
                {...(f.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors group-hover:text-sage"
              >
                {f.cta.label}
                <span
                  aria-hidden
                  className="transition-transform group-hover:translate-x-0.5"
                >
                  &rarr;
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
