import { NextResponse } from "next/server";

// Provider-agnostic newsletter intake for Brett's Letter.
// When NEWSLETTER_WEBHOOK_URL is set (GHL inbound webhook for the Brett K Moore
// sub-account, or Resend / Formspree), the submission is forwarded there.
// When unset, the submission is accepted and logged so the form works in
// preview without a backend. Wire the env var to go live.
export async function POST(request: Request) {
  let email = "";
  try {
    const body = await request.json();
    email = String(body?.email ?? "").trim().toLowerCase();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Invalid email." }, { status: 422 });
  }

  const webhook = process.env.NEWSLETTER_WEBHOOK_URL;
  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          source: "brettkmoore.com",
          list: "Brett's Letter",
        }),
      });
      if (!res.ok) {
        return NextResponse.json(
          { error: "Subscription service rejected the request." },
          { status: 502 },
        );
      }
    } catch {
      return NextResponse.json(
        { error: "Could not reach the subscription service." },
        { status: 502 },
      );
    }
  } else {
    // No backend wired yet. Accept gracefully so the UX works in preview.
    console.log(`[brett's letter] subscribe (no webhook configured): ${email}`);
  }

  return NextResponse.json({ ok: true });
}
