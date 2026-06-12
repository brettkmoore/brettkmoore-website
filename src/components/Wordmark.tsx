import { clsx } from "@/lib/clsx";

export function Wordmark({
  className,
  tone = "ink",
}: {
  className?: string;
  tone?: "ink" | "paper";
}) {
  return (
    <span
      className={clsx(
        "font-display italic font-black lowercase tracking-[var(--tracking-wordmark)] leading-none select-none",
        tone === "ink" ? "text-ink" : "text-paper",
        className,
      )}
      aria-label="brett k moore"
    >
      brett k moore<span className="text-sage not-italic">.</span>
    </span>
  );
}
