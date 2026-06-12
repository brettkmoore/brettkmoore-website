import type { CSSProperties, ReactNode } from "react";
import { clsx } from "@/lib/clsx";

// Server-safe reveal wrapper. Renders a .reveal element that the page-level
// RevealObserver animates into view. Stagger via `delay` (seconds).
export function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "span";
}) {
  const style = delay
    ? ({ "--reveal-delay": `${Math.round(delay * 1000)}ms` } as CSSProperties)
    : undefined;
  return (
    <Tag className={clsx("reveal", className)} style={style}>
      {children}
    </Tag>
  );
}
