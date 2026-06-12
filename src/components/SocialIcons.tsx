import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export const icons: Record<string, (p: IconProps) => React.ReactElement> = {
  Instagram: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  LinkedIn: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M7 10v7" strokeLinecap="round" />
      <circle cx="7" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
      <path d="M11 17v-4a2.2 2.2 0 0 1 4.4 0v4M11 17v-7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  YouTube: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="M10.5 9.2v5.6l4.6-2.8z" fill="currentColor" stroke="none" />
    </svg>
  ),
  X: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" {...p}>
      <path d="M4 4l16 16M20 4L4 20" strokeLinecap="round" />
    </svg>
  ),
};
