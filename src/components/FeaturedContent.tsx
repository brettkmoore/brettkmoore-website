import { featured } from "@/lib/content";
import { Reveal } from "./Reveal";

export function FeaturedContent() {
  return (
    <section id="work" className="relative scroll-mt-24 px-6 py-24 lg:px-10 lg:py-32">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <p className="eyebrow">Now</p>
          <h2 className="font-display mt-5 text-3xl font-medium italic text-ink sm:text-4xl">
            The work
          </h2>
        </Reveal>

        {/* editorial rows, hairline dividers, one focal point each */}
        <div className="mt-14">
          {featured.map((f, i) => (
            <Reveal
              key={f.title}
              delay={i * 0.08}
              className="grid gap-4 border-t border-line py-10 sm:grid-cols-[8rem_1fr] sm:gap-10 lg:py-12"
            >
              <span className="eyebrow pt-1.5">{f.kind}</span>
              <div>
                <h3 className="font-display text-balance text-2xl font-medium italic leading-tight text-ink sm:text-[1.7rem]">
                  {f.title}
                </h3>
                <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-ink-soft/90">
                  {f.subtitle}
                </p>
                <a
                  href={f.cta.href}
                  {...(f.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-accent-deep"
                >
                  {f.cta.label}
                  <span
                    aria-hidden
                    className="transition-transform group-hover:translate-x-0.5"
                  >
                    &rarr;
                  </span>
                </a>
              </div>
            </Reveal>
          ))}
          <hr className="border-line" />
        </div>
      </div>
    </section>
  );
}
