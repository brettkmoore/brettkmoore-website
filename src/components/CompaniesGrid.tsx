import { companies, companiesIntro } from "@/lib/content";
import { Reveal } from "./Reveal";
import { clsx } from "@/lib/clsx";

export function CompaniesGrid() {
  return (
    <section
      id="companies"
      className="relative scroll-mt-24 px-6 py-24 lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <p className="eyebrow">Companies</p>
          <h2 className="font-display mt-5 max-w-2xl text-balance text-3xl font-medium italic leading-tight text-ink sm:text-4xl">
            Where the work lives
          </h2>
          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-ink-soft/90 sm:text-[1.05rem]">
            {companiesIntro}
          </p>
        </Reveal>

        {/* minimal two-column list, hairline rules, no boxes */}
        <div className="mt-14 grid gap-x-14 sm:grid-cols-2">
          {companies.map((c, i) => {
            const isLinked = Boolean(c.href);
            const Tag = isLinked ? "a" : "div";
            return (
              <Reveal key={c.name} delay={(i % 2) * 0.06}>
                <Tag
                  {...(isLinked
                    ? {
                        href: c.href,
                        target: "_blank",
                        rel: "noopener noreferrer",
                      }
                    : {})}
                  className={clsx(
                    "group block border-t border-line py-7",
                    isLinked && "transition-colors",
                  )}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <h3
                      className={clsx(
                        "font-display text-xl font-medium italic text-ink",
                        isLinked && "transition-colors group-hover:text-accent-deep",
                      )}
                    >
                      {c.name}
                    </h3>
                    {isLinked && (
                      <span
                        aria-hidden
                        className="text-caption transition-all group-hover:translate-x-0.5 group-hover:text-accent-deep"
                      >
                        &nearr;
                      </span>
                    )}
                  </div>
                  <p className="eyebrow mt-2 !text-[0.65rem]">{c.role}</p>
                  <p className="mt-3 text-pretty text-[0.95rem] leading-relaxed text-ink-soft/85">
                    {c.body}
                  </p>
                </Tag>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
