import { companies } from "@/lib/content";
import { Reveal } from "./Reveal";
import { clsx } from "@/lib/clsx";

export function CompaniesGrid() {
  return (
    <section
      id="companies"
      className="relative scroll-mt-24 border-y border-stone/30 bg-paper-deep/50 px-6 py-20 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-sage-deep">
            A portfolio of companies
          </p>
          <h2 className="font-display mt-5 max-w-2xl text-balance text-4xl font-black italic leading-[0.98] text-ink sm:text-5xl">
            Where the work lives.
          </h2>
          <p className="mt-6 max-w-xl text-pretty text-[1.02rem] leading-relaxed text-ink-soft/85">
            Seven companies across podcasting, AI consulting, publishing, and brand systems. Some are the public surface. The rest are how I keep the practice honest.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-stone/30 bg-stone/30 sm:grid-cols-2 lg:grid-cols-3">
          {companies.map((c, i) => {
            const isLinked = Boolean(c.href);
            const Tag = isLinked ? "a" : "div";
            return (
              <Reveal key={c.name} delay={(i % 3) * 0.06}>
                <Tag
                  {...(isLinked
                    ? {
                        href: c.href,
                        target: "_blank",
                        rel: "noopener noreferrer",
                      }
                    : {})}
                  className={clsx(
                    "group flex h-full flex-col bg-paper p-7 transition-colors lg:p-8",
                    isLinked && "hover:bg-paper-deep",
                  )}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-xl font-black italic text-ink">
                      {c.name}
                    </h3>
                    {isLinked && (
                      <span
                        aria-hidden
                        className="text-caption transition-all group-hover:translate-x-0.5 group-hover:text-sage"
                      >
                        &nearr;
                      </span>
                    )}
                  </div>
                  <p className="mt-1 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-sage-deep">
                    {c.role}
                  </p>
                  <p className="mt-4 flex-1 text-pretty text-[0.92rem] leading-relaxed text-ink-soft/80">
                    {c.body}
                  </p>
                  <span className="mt-5 text-xs font-medium text-caption">
                    {isLinked
                      ? c.href!.replace(/^https?:\/\//, "")
                      : "Site in progress"}
                  </span>
                </Tag>
              </Reveal>
            );
          })}

          {/* closing cell fills the trailing grid space and reinforces the frame */}
          <Reveal className="flex flex-col justify-center bg-paper p-7 sm:col-span-1 lg:col-span-2 lg:p-8">
            <span className="font-display text-2xl font-black italic text-ink">
              b<span className="text-sage not-italic">.</span>
            </span>
            <p className="font-display mt-3 max-w-md text-pretty text-lg font-light italic leading-snug text-ink-soft/70">
              Seven companies. One operating frame. The same five rings run underneath all of them.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
