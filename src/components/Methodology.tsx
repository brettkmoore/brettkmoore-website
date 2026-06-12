import { methodology } from "@/lib/content";
import { Reveal } from "./Reveal";

// Concentric five-ring diagram, Dream at the center. Sage strokes on paper.
function Rings() {
  const radii = [46, 37, 28, 19, 10];
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" role="img" aria-label="Five concentric rings with Dream at the center">
      {radii.map((r, i) => (
        <circle
          key={r}
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke="var(--color-sage)"
          strokeWidth="0.5"
          opacity={0.25 + i * 0.14}
        />
      ))}
      <circle cx="50" cy="50" r="3" fill="var(--color-sage)" />
    </svg>
  );
}

export function Methodology() {
  return (
    <section
      id="methodology"
      className="relative scroll-mt-24 px-6 py-20 lg:px-10 lg:py-28"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-sage-deep">
            {methodology.eyebrow}
          </p>
          <h2 className="font-display mt-6 text-balance text-4xl font-black italic leading-[0.98] text-ink sm:text-5xl">
            {methodology.title}
          </h2>
          <div className="mt-7 space-y-5 text-pretty text-[1.02rem] leading-relaxed text-ink-soft/90">
            {methodology.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="relative mx-auto w-full max-w-sm">
          <div className="relative aspect-square">
            <Rings />
            {/* ring labels */}
            <ul className="absolute inset-0">
              {methodology.rings.map((ring, i) => (
                <li
                  key={ring}
                  className="absolute left-1/2 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-caption"
                  style={{
                    top: `${8 + i * 9}%`,
                    transform: "translateX(-50%)",
                  }}
                >
                  {ring}
                </li>
              ))}
              <li
                className="font-display absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-sm font-black italic text-sage-deep"
              >
                Dream
              </li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
