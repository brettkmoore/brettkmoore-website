"use client";

import { useState } from "react";
import { newsletter } from "@/lib/content";
import { Reveal } from "./Reveal";

type State = "idle" | "loading" | "success" | "error";

// When a GoHighLevel form URL is provided, embed it directly. Otherwise the
// styled native form below runs and posts to /api/subscribe (which forwards to
// the GHL inbound webhook when NEWSLETTER_WEBHOOK_URL is set).
// TODO(brett): set NEXT_PUBLIC_GHL_FORM_URL to the Brett's Letter GHL form URL.
const ghlFormUrl = process.env.NEXT_PUBLIC_GHL_FORM_URL;

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "loading") return;

    // honeypot
    const form = e.currentTarget;
    const trap = (form.elements.namedItem("company") as HTMLInputElement)?.value;
    if (trap) return;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setState("error");
      setError("Enter a valid email address.");
      return;
    }

    setState("loading");
    setError("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error("Request failed");
      setState("success");
      setEmail("");
    } catch {
      setState("error");
      setError("Something went wrong. Try again, or email brett@brettkmoore.com.");
    }
  }

  return (
    <section
      id="letter"
      className="relative scroll-mt-24 border-t border-line px-6 py-24 lg:px-10 lg:py-32"
    >
      <Reveal className="mx-auto max-w-3xl text-center">
        <p className="eyebrow">{newsletter.eyebrow}</p>
        <h2 className="font-display mx-auto mt-5 max-w-2xl text-balance text-3xl font-medium italic leading-tight text-ink sm:text-4xl">
          {newsletter.name}
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-ink-soft/90 sm:text-[1.05rem]">
          {newsletter.pitch}
        </p>

        {ghlFormUrl ? (
          <div className="mx-auto mt-10 max-w-md">
            <iframe
              src={ghlFormUrl}
              title="Subscribe to Brett's Letter"
              className="h-[220px] w-full rounded-2xl border border-line bg-paper"
              loading="lazy"
            />
          </div>
        ) : state === "success" ? (
          <p
            className="font-display mx-auto mt-10 max-w-md text-xl font-medium italic text-accent-deep"
            role="status"
          >
            {newsletter.success}
          </p>
        ) : (
          <form
            onSubmit={onSubmit}
            className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row"
            noValidate
          >
            {/* honeypot */}
            <input
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden
              className="hidden"
            />
            <label htmlFor="email" className="sr-only">
              Email address
            </label>
            <input
              id="email"
              type="email"
              name="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={newsletter.placeholder}
              autoComplete="email"
              className="flex-1 rounded-full border border-ink/15 bg-paper px-5 py-3.5 text-base text-ink placeholder:text-caption focus:border-accent-deep focus:outline-none"
            />
            <button
              type="submit"
              disabled={state === "loading"}
              className="rounded-full bg-ink px-7 py-3.5 text-base font-semibold text-paper transition-colors hover:bg-ink-soft disabled:opacity-60"
            >
              {state === "loading" ? "Adding you…" : newsletter.cta}
            </button>
          </form>
        )}

        {state === "error" && (
          <p className="mt-4 text-sm font-medium text-accent-deep" role="alert">
            {error}
          </p>
        )}

        <p className="mt-5 text-xs text-caption">
          No spam. One send when there is something worth sending.
        </p>
      </Reveal>
    </section>
  );
}
