import type { Metadata } from "next";
import { businesses, companies } from "@/lib/content";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { clsx } from "@/lib/clsx";

export const metadata: Metadata = {
  title: "Companies",
  description:
    "The seven companies Brett K Moore operates: PodcastNetwork.org, AI Expert, Apex Podcast Co, Pentatype, BB Agent Products, Legacy Publishing, and The Brand Spine.",
  alternates: { canonical: "/businesses" },
};

export default function BusinessesPage() {
  return (
    <main id="main" className="relative z-10">
      <PageHeader eyebrow={businesses.eyebrow} title={businesses.title} lede={businesses.lede} />

      <section className="relative px-6 pb-24 lg:px-10 lg:pb-32">
        <div className="mx-auto max-w-4xl">
          <div className="grid gap-x-14 sm:grid-cols-2">
            {companies.map((c, i) => {
              const isLinked = Boolean(c.href);
              const Tag = isLinked ? "a" : "div";
              return (
                <Reveal key={c.name} delay={(i % 2) * 0.06}>
                  <Tag
                    {...(isLinked
                      ? { href: c.href, target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className={clsx(
                      "group block h-full border-t border-line py-7",
                      isLinked && "transition-colors",
                    )}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <h2
                        className={clsx(
                          "font-display text-xl font-medium italic text-ink",
                          isLinked && "transition-colors group-hover:text-accent-deep",
                        )}
                      >
                        {c.name}
                      </h2>
                      {isLinked && (
                        <span
                          aria-hidden
                          className="text-caption transition-all group-hover:translate-x-0.5 group-hover:text-accent-deep"
                        >
                          &nearr;
                        </span>
                      )}
                    </div>
                    <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <p className="eyebrow !text-[0.65rem]">{c.role}</p>
                      <span aria-hidden className="text-caption/60">
                        &middot;
                      </span>
                      <p className="text-[0.7rem] font-medium uppercase tracking-[0.14em] text-caption">
                        {c.partner}
                      </p>
                    </div>
                    <p className="mt-3 text-pretty text-[0.95rem] leading-relaxed text-ink-soft/85">
                      {c.body}
                    </p>
                  </Tag>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.1}>
            <p className="mt-14 max-w-2xl text-pretty text-sm leading-relaxed text-caption">
              Each company runs its own offers and its own audience. This page names the roles and the
              partners. The pricing and the sign-up live on each company&rsquo;s own site.
            </p>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
