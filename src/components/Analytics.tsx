import Script from "next/script";

// Privacy-respecting analytics, env-var gated. Renders the Plausible script
// only when NEXT_PUBLIC_PLAUSIBLE_DOMAIN is set. No cookies, no consent banner.
export function Analytics() {
  const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  if (!domain) return null;

  const src =
    process.env.NEXT_PUBLIC_PLAUSIBLE_SRC || "https://plausible.io/js/script.js";

  return (
    <Script
      defer
      data-domain={domain}
      src={src}
      strategy="afterInteractive"
    />
  );
}
