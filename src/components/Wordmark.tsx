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
        "font-display italic font-medium lowercase tracking-[-0.01em] leading-none select-none",
        tone === "ink" ? "text-ink" : "text-paper",
        className,
      )}
      aria-label="brett k moore"
    >
      brett k moore<span className="text-accent not-italic">.</span>
    </span>
  );
}
