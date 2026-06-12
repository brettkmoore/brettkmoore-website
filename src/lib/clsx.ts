// Minimal classnames joiner. Keeps the bundle lean, no runtime dependency.
export function clsx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}
