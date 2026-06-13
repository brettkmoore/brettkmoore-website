"use client";

import { useEffect, useState } from "react";
import { Wordmark } from "./Wordmark";
import { site } from "@/lib/content";
import { clsx } from "@/lib/clsx";

const links = [
  { label: "The work", href: "#work" },
  { label: "Companies", href: "#companies" },
  { label: "Brett's Letter", href: "#letter" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-40 transition-all duration-500",
        scrolled
          ? "border-b border-line bg-paper/80 backdrop-blur-md"
          : "border-b border-transparent",
      )}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-10">
        <a href="#top" className="shrink-0" aria-label="Brett K Moore, home">
          <Wordmark className="text-xl" />
        </a>
        <div className="flex items-center gap-1 sm:gap-2">
          <ul className="hidden items-center gap-1 sm:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-full px-3 py-2 text-sm font-medium text-ink-soft transition-colors hover:text-accent-deep"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={`mailto:${site.email}`}
            className="rounded-full border border-ink/15 px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-accent-deep hover:text-accent-deep"
          >
            Get in touch
          </a>
        </div>
      </nav>
    </header>
  );
}
