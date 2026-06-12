import { clsx } from "@/lib/clsx";

// Circular portrait slot. No current portrait asset exists in the brand folder,
// so this renders an on-brand monogram medallion as a deliberate placeholder.
// To swap in the real photo: drop a square headshot at public/brett-k-moore.jpg
// and replace the medallion markup with a next/image fill inside the same frame.
export function Portrait({ className }: { className?: string }) {
  return (
    <div
      className={clsx(
        "relative aspect-square w-full rounded-full",
        className,
      )}
    >
      {/* Soft Sage halo */}
      <div className="absolute -inset-3 rounded-full bg-sage/10 blur-2xl" aria-hidden />
      {/* Sage ring */}
      <div className="absolute inset-0 rounded-full ring-1 ring-sage/40" aria-hidden />
      <div
        className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full border border-stone/40 bg-paper-deep"
        role="img"
        aria-label="Brett K Moore"
      >
        {/* concentric ring echo of the five-ring frame */}
        <svg
          className="absolute inset-0 h-full w-full text-sage/15"
          viewBox="0 0 100 100"
          fill="none"
          aria-hidden
        >
          {[40, 31, 22, 13].map((r) => (
            <circle key={r} cx="50" cy="50" r={r} stroke="currentColor" strokeWidth="0.4" />
          ))}
        </svg>
        <span className="font-display text-ink relative select-none text-[34%] font-black italic leading-none">
          b<span className="text-sage not-italic">.</span>
        </span>
      </div>
    </div>
  );
}
