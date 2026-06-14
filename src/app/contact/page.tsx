import type { Metadata } from "next";
import { contact, site } from "@/lib/content";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Brett K Moore by email.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main id="main" className="relative z-10">
      <PageHeader eyebrow={contact.eyebrow} title={contact.title} lede={contact.lede} />

      <section className="relative px-6 pb-28 lg:px-10 lg:pb-36">
        <div className="mx-auto max-w-2xl">
          <Reveal>
            <a
              href={`mailto:${site.email}`}
              className="group inline-flex items-center gap-3 font-display text-2xl font-medium italic text-ink transition-colors hover:text-accent-deep sm:text-3xl"
            >
              {site.email}
              <span aria-hidden className="text-xl transition-transform group-hover:translate-x-0.5">
                &rarr;
              </span>
            </a>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="mt-12 text-sm font-medium uppercase tracking-[0.18em] text-caption">
              Good reasons to write
            </p>
            <ul className="mt-5 border-t border-line">
              {contact.reasons.map((r) => (
                <li
                  key={r}
                  className="border-b border-line py-4 text-pretty text-base leading-relaxed text-ink-soft/90"
                >
                  {r}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="mt-8 text-pretty text-base leading-relaxed text-ink-soft/80">
              {contact.note}
            </p>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
