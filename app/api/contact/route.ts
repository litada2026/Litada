import { NextResponse } from "next/server";
import nodemailer, { type Transporter } from "nodemailer";

import { contact } from "@/data/site-data";

/*
 * Receives the contact form and emails it to LITADA through the company
 * mailbox over SMTP. Configure on the server (.env.production), never in code:
 *   SMTP_HOST           e.g. smtp.gmail.com or the mail host's SMTP server
 *   SMTP_PORT           465 (SSL) or 587 (STARTTLS); default 465
 *   SMTP_USER           mailbox login, e.g. it@litada.com
 *   SMTP_PASS           mailbox password or app password
 *   CONTACT_FROM_EMAIL  optional sender; defaults to SMTP_USER
 *   CONTACT_TO_EMAIL    optional recipient; defaults to the public contact address
 * Without them the route answers 503 and the form offers other ways to send.
 */

export const runtime = "nodejs";

let transporter: Transporter | null = null;

function getTransporter() {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) return null;
  if (!transporter) {
    const port = Number(process.env.SMTP_PORT) || 465;
    transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
      // Fail fast so the visitor gets the fallback instead of a long wait.
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 20_000,
    });
  }
  return transporter;
}

type Payload = {
  name?: unknown;
  company?: unknown;
  reach?: unknown;
  topic?: unknown;
  message?: unknown;
  /** Honeypot: hidden from people, filled in by bots. */
  website?: unknown;
  /** Language version of the site the visitor wrote from: "vi" or "en". */
  lang?: unknown;
};

const limits = { name: 100, company: 150, reach: 120, topic: 120, message: 4000 };

const clean = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

/** Single-line fields end up in mail headers, so line breaks are collapsed. */
const line = (value: unknown, max: number) => clean(value, max).replace(/[\r\n]+/g, " ");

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

  const name = line(body.name, limits.name);
  const company = line(body.company, limits.company);
  const reach = line(body.reach, limits.reach);
  const topic = line(body.topic, limits.topic);
  const message = clean(body.message, limits.message);
  const english = body.lang === "en";

  if (!name || reach.length < 6 || !topic || message.length < 10) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (throttled(ip)) return NextResponse.json({ error: "rate_limited" }, { status: 429 });

  const mailer = getTransporter();
  if (!mailer) return NextResponse.json({ error: "not_configured" }, { status: 503 });
  const from = process.env.CONTACT_FROM_EMAIL || process.env.SMTP_USER!;
  const to = process.env.CONTACT_TO_EMAIL || contact.email;

  const replyTo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(reach) ? reach : undefined;
  const text = [
    `Họ tên: ${name}`,
    `Công ty: ${company || "(không ghi)"}`,
    `Liên hệ lại qua: ${reach}`,
    `Mảng quan tâm: ${topic}`,
    `Gửi từ: ${english ? "bản tiếng Anh (khách nước ngoài, nên trả lời bằng tiếng Anh)" : "bản tiếng Việt"}`,
    "",
    message,
  ].join("\n");

  try {
    await mailer.sendMail({
      from,
      to,
      subject: `[Website${english ? " EN" : ""}] ${topic}: ${company || name}`,
      text,
      ...(replyTo ? { replyTo } : {}),
    });
  } catch (error) {
    console.error("Contact email failed", error);
    return NextResponse.json({ error: "send_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
