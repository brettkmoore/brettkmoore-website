import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

// The standard header for routed pages. Clears the fixed nav, then lands the
// eyebrow, the Fraunces title, and an optional lede in the house rhythm.
export function PageHeader({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  children?: ReactNode;
}) {
  return (
    <header className="relative px-6 pt-36 pb-12 lg:px-10 lg:pt-44 lg:pb-16">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="font-display mt-6 max-w-3xl text-balance text-[clamp(2.5rem,6vw,4rem)] font-medium italic leading-[1.05] tracking-[-0.015em] text-ink">
            {title}
          </h1>
        </Reveal>
        {lede ? (
          <Reveal delay={0.16}>
            <p className="mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-ink-soft sm:text-xl">
              {lede}
            </p>
          </Reveal>
        ) : null}
        {children}
      </div>
    </header>
  );
}
