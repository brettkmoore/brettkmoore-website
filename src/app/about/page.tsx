import type { Metadata } from "next";
import Link from "next/link";
import { about } from "@/lib/content";
import { PageHeader } from "@/components/PageHeader";
import { Methodology } from "@/components/Methodology";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "Brett K Moore is an author, podcaster, and multi-business operator based in Hawaii. He co-authored AI or Die, co-hosts The Apex Podcast, and runs seven companies in parallel.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main id="main" className="relative z-10">
      <PageHeader eyebrow={about.eyebrow} title={about.title} lede={about.lede} />

      <section className="relative px-6 pb-20 lg:px-10 lg:pb-28">
        <div className="mx-auto max-w-2xl">
          <Reveal className="space-y-6 text-pretty text-base leading-[1.85] text-ink-soft/90 sm:text-[1.08rem]">
            {about.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </Reveal>

          <Reveal delay={0.1} className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link
              href="/businesses"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-base font-semibold text-paper transition-colors hover:bg-ink-soft"
            >
              See the companies
              <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                &rarr;
              </span>
            </Link>
            <Link
              href="/book"
              className="text-base font-medium text-ink-soft underline decoration-line decoration-1 underline-offset-[6px] transition-colors hover:text-accent-deep hover:decoration-accent-deep"
            >
              Read the book
            </Link>
          </Reveal>
        </div>
      </section>

      <Methodology />
    </main>
  );
}
