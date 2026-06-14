import type { Metadata } from "next";
import { journal } from "@/lib/content";
import { PageHeader } from "@/components/PageHeader";
import { Newsletter } from "@/components/Newsletter";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Field notes from Brett K Moore on building companies in parallel, the five-ring frame in practice, and the operator version of the AI conversation.",
  alternates: { canonical: "/journal" },
};

export default function JournalPage() {
  return (
    <main id="main" className="relative z-10">
      <PageHeader eyebrow={journal.eyebrow} title={journal.title} lede={journal.lede} />

      <section className="relative px-6 pb-12 lg:px-10 lg:pb-16">
        <div className="mx-auto max-w-2xl">
          {journal.posts.length === 0 ? (
            <Reveal>
              <p className="border-t border-line pt-10 text-pretty text-base leading-relaxed text-ink-soft/90 sm:text-[1.08rem]">
                {journal.empty}
              </p>
            </Reveal>
          ) : (
            <div>
              {journal.posts.map((post, i) => (
                <Reveal
                  key={post.href}
                  delay={i * 0.06}
                  className="grid gap-2 border-t border-line py-8 sm:grid-cols-[7rem_1fr] sm:gap-8"
                >
                  <time className="text-sm tabular-nums text-caption">{post.date}</time>
                  <div>
                    <h2 className="font-display text-xl font-medium italic text-ink">
                      <a href={post.href} className="transition-colors hover:text-accent-deep">
                        {post.title}
                      </a>
                    </h2>
                    <p className="mt-3 text-pretty text-base leading-relaxed text-ink-soft/85">
                      {post.excerpt}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <Newsletter />
    </main>
  );
}
