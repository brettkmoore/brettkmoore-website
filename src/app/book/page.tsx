import type { Metadata } from "next";
import { book } from "@/lib/content";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "AI or Die",
  description:
    "AI or Die: The Small Business Survival Guide to the Artificial Intelligence Revolution. Co-authored by Brett K Moore and Mike Partners.",
  alternates: { canonical: "/book" },
};

export default function BookPage() {
  return (
    <main id="main" className="relative z-10">
      <PageHeader eyebrow={book.eyebrow} title={book.title}>
        <Reveal delay={0.16}>
          <p className="mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-ink-soft sm:text-xl">
            {book.subtitle}
          </p>
          <p className="mt-3 text-sm font-medium text-caption">{book.byline}</p>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            {book.buy.map((b) => (
              <a
                key={b.label}
                href={b.href}
                {...(b.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={
                  b.primary
                    ? "group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-base font-semibold text-paper transition-colors hover:bg-ink-soft"
                    : "text-base font-medium text-ink-soft underline decoration-line decoration-1 underline-offset-[6px] transition-colors hover:text-accent-deep hover:decoration-accent-deep"
                }
              >
                {b.label}
                {b.primary ? (
                  <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                    &rarr;
                  </span>
                ) : null}
              </a>
            ))}
          </div>
        </Reveal>
      </PageHeader>

      <section className="relative px-6 pb-16 lg:px-10 lg:pb-20">
        <div className="mx-auto max-w-2xl">
          <Reveal>
            <p className="font-display text-balance text-2xl font-medium italic leading-snug text-accent-deep sm:text-[1.7rem]">
              {book.thesis}
            </p>
          </Reveal>
          <Reveal delay={0.08} className="mt-8 space-y-6 text-pretty text-base leading-[1.85] text-ink-soft/90 sm:text-[1.08rem]">
            {book.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="relative border-t border-line bg-paper-deep/60 px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <p className="eyebrow">Author Q&amp;A</p>
            <h2 className="font-display mt-5 text-3xl font-medium italic text-ink sm:text-4xl">
              A few questions
            </h2>
          </Reveal>
          <dl className="mt-12">
            {book.qa.map((item, i) => (
              <Reveal
                key={item.q}
                delay={i * 0.06}
                className="grid gap-3 border-t border-line py-8 sm:grid-cols-[1fr_1.4fr] sm:gap-12"
              >
                <dt className="font-display text-lg font-medium italic text-ink">{item.q}</dt>
                <dd className="text-pretty text-base leading-relaxed text-ink-soft/90">{item.a}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>
    </main>
  );
}
