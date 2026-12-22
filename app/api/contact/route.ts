import { NextResponse } from "next/server";

import { contact } from "@/data/site-data";

/*
 * Receives the contact form and emails it to LITADA through Resend
 * (https://resend.com). Configure in the hosting environment, never in code:
 *   RESEND_API_KEY      API key from Resend
 *   CONTACT_FROM_EMAIL  sender on a domain verified in Resend, e.g. "Website LITADA <web@litada.com>"
 *   CONTACT_TO_EMAIL    optional; defaults to the public contact address
 * Without them the route answers 503 and the form offers other ways to send.
 */

type Payload = {
  name?: unknown;
  company?: unknown;
  reach?: unknown;
  topic?: unknown;
  message?: unknown;
  /** Honeypot: hidden from people, filled in by bots. */
  website?: unknown;
};

const limits = { name: 100, company: 150, reach: 120, topic: 120, message: 4000 };

const clean = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

/** Best-effort throttle per IP; resets when the server instance restarts. */
const recent = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function throttled(ip: string) {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  recent.set(ip, hits);
  return hits.length > MAX_PER_WINDOW;
}

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  // Bots that fill the hidden field get a normal-looking answer and nothing is sent.
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const name = clean(body.name, limits.name);
  const company = clean(body.company, limits.company);
  const reach = clean(body.reach, limits.reach);
  const topic = clean(body.topic, limits.topic);
  const message = clean(body.message, limits.message);

  if (!name || reach.length < 6 || !topic || message.length < 10) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (throttled(ip)) return NextResponse.json({ error: "rate_limited" }, { status: 429 });

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL || contact.email;
  if (!apiKey || !from) return NextResponse.json({ error: "not_configured" }, { status: 503 });

  const replyTo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(reach) ? reach : undefined;
  const text = [
    `Họ tên: ${name}`,
    `Công ty: ${company || "(không ghi)"}`,
    `Liên hệ lại qua: ${reach}`,
    `Mảng quan tâm: ${topic}`,
    "",
    message,
  ].join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      subject: `[Website] ${topic}: ${company || name}`,
      text,
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
  });

  if (!res.ok) {
    console.error("Contact email failed", res.status, await res.text());
    return NextResponse.json({ error: "send_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
