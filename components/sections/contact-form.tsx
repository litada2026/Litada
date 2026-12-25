"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { contact } from "@/data/site-data";
import type { Dictionary } from "@/dictionaries/vi";
import { fill, type Locale } from "@/lib/i18n";

const field =
  "mt-1.5 w-full rounded-[3px] border border-white/30 bg-white px-3.5 py-2.5 text-ink placeholder:text-muted/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent"; reach: string }
  | { kind: "fallback"; subject: string; body: string; reason: "unavailable" | "invalid" | "busy" };

/**
 * Sends the enquiry to /api/contact. If the site cannot send it (not configured,
 * offline, rate limited), the visitor keeps what they typed and gets other ways
 * to reach LITADA instead of a dead end.
 */
export function ContactForm({
  lang,
  t,
  serviceNames,
}: {
  lang: Locale;
  t: Dictionary["contactForm"];
  /** Service names in the page language, used as the first topics. */
  serviceNames: string[];
}) {
  const topics = [...serviceNames, ...t.extraTopics];
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [copied, setCopied] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const payload = {
      name: get("name"),
      company: get("company"),
      reach: get("reach"),
      topic: get("topic"),
      message: get("message"),
      website: get("website"),
      lang,
    };

    const subject = fill(t.mailSubject, { topic: payload.topic, from: payload.company || payload.name });
    const body = [
      `${t.mailName}: ${payload.name}`,
      `${t.mailCompany}: ${payload.company}`,
      `${t.mailReach}: ${payload.reach}`,
      `${t.mailTopic}: ${payload.topic}`,
      "",
      payload.message,
    ].join("\n");

    setStatus({ kind: "sending" });
    setCopied(false);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setStatus({ kind: "sent", reach: payload.reach });
        return;
      }
      const reason = res.status === 400 ? "invalid" : res.status === 429 ? "busy" : "unavailable";
      setStatus({ kind: "fallback", subject, body, reason });
    } catch {
      setStatus({ kind: "fallback", subject, body, reason: "unavailable" });
    }
  }

  if (status.kind === "sent") {
    return (
      <div role="status" className="rounded-2xl bg-white p-8 text-ink">
        <p className="text-xl font-semibold">{t.sentTitle}</p>
        <p className="mt-2 leading-relaxed text-muted">
          {t.sentText.split("{reach}").map((part, i) => (
            <span key={i}>
              {i > 0 && <span className="font-semibold text-ink">{status.reach}</span>}
              {part}
            </span>
          ))}
        </p>
        <button
          type="button"
          onClick={() => setStatus({ kind: "idle" })}
          className="mt-5 text-sm font-semibold text-cobalt underline underline-offset-4"
        >
          {t.sendAnother}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
      <label className="text-[0.9375rem] font-medium">
        {t.name}
        <input name="name" required maxLength={100} autoComplete="name" className={field} />
      </label>
      <label className="text-[0.9375rem] font-medium">
        {t.company}
        <input name="company" maxLength={150} autoComplete="organization" className={field} />
      </label>
      <label className="text-[0.9375rem] font-medium sm:col-span-2">
        {t.reach}
        <input name="reach" required minLength={6} maxLength={120} autoComplete={lang === "vi" ? "tel" : "email"} className={field} />
      </label>
      <label className="text-[0.9375rem] font-medium sm:col-span-2">
        {t.topic}
        <select name="topic" required defaultValue="" className={field}>
          <option value="" disabled>
            {t.topicPlaceholder}
          </option>
          {topics.map((topic) => (
            <option key={topic}>{topic}</option>
          ))}
        </select>
      </label>
      <label className="text-[0.9375rem] font-medium sm:col-span-2">
        {t.message}
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={4000}
          rows={5}
          placeholder={t.messagePlaceholder}
          className={field}
        />
      </label>
      {/* Hidden from people; bots tend to fill every field. */}
      <label aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>

      <div className="sm:col-span-2">
        <Button type="submit" size="lg" variant="white" disabled={status.kind === "sending"}>
          {status.kind === "sending" ? t.sending : t.submit}
        </Button>
        <p className="mt-3 text-sm text-white/70">
          {t.privacy}
        </p>
      </div>

      {status.kind === "fallback" && (
        <div role="alert" className="rounded-2xl bg-white p-6 text-ink sm:col-span-2">
          <p className="font-semibold">
            {status.reason === "invalid"
              ? t.invalid
              : status.reason === "busy"
                ? t.busy
                : t.unavailable}
          </p>
          {status.reason !== "invalid" && (
            <div className="mt-4 flex flex-wrap gap-2.5">
              <a
                href={`mailto:${contact.email}?subject=${encodeURIComponent(status.subject)}&body=${encodeURIComponent(status.body)}`}
                className="rounded-full bg-cobalt px-4 py-2 text-sm font-semibold text-white hover:bg-cobalt-deep"
              >
                {t.sendEmail}
              </a>
              <button
                type="button"
                onClick={async () => {
                  await navigator.clipboard.writeText(status.body);
                  setCopied(true);
                }}
                className="rounded-full border border-rule px-4 py-2 text-sm font-semibold hover:border-cobalt hover:text-cobalt"
              >
                {copied ? t.copied : t.copy}
              </button>
              {contact.zalo && lang === "vi" && (
                <a
                  href={`https://zalo.me/${contact.zalo}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-rule px-4 py-2 text-sm font-semibold hover:border-cobalt hover:text-cobalt"
                >
                  {t.zalo}
                </a>
              )}
              {contact.phone && (
                <a
                  href={`tel:${contact.phone}`}
                  className="rounded-full border border-rule px-4 py-2 text-sm font-semibold hover:border-cobalt hover:text-cobalt"
                >
                  {fill(t.call, { phone: contact.phone })}
                </a>
              )}
            </div>
          )}
          {status.reason !== "invalid" && (
            <p className="mt-3 text-sm text-muted">{fill(t.inbox, { email: contact.email })}</p>
          )}
        </div>
      )}
    </form>
  );
}
