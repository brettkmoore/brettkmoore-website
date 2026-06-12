"use client";

import { useEffect } from "react";

// Single IntersectionObserver for every .reveal element on the page. Adds
// .is-visible when an element scrolls into view. Elements already in view at
// mount reveal immediately, so above-the-fold content does not flash.
export function RevealObserver() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (els.length === 0) return;

    // Reveal everything at once for reduced-motion users, environments without
    // IntersectionObserver, or when ?reveal=all is set (screenshots, testing).
    const revealAll =
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      new URLSearchParams(window.location.search).get("reveal") === "all";

    if (revealAll) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const io = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
