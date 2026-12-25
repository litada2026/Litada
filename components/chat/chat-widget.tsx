"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { SendHorizontal, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

import { Mascot } from "@/components/chat/mascot";
import type { Dictionary } from "@/dictionaries/vi";
import { reply, type BotReply, type Knowledge } from "@/lib/chatbot";
import { cn } from "@/lib/utils";

type Message = { id: number; from: "bot" | "user" } & BotReply;

const GREETED_KEY = "litada-chat-greeted";

/** knowledge is built on the server for the page language (lib/chatbot-knowledge.ts). */
export function ChatWidget({ t, knowledge }: { t: Dictionary["chat"]; knowledge: Knowledge }) {
  const welcome: BotReply = { text: t.welcome, suggestions: knowledge.starters };
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([{ id: 0, from: "bot", ...welcome }]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [teaser, setTeaser] = useState(false);

  const nextId = useRef(1);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const timers = useRef<number[]>([]);

  // A small hello next to the mascot, once per visit, if the chat hasn't been opened.
  useEffect(() => {
    if (sessionStorage.getItem(GREETED_KEY)) return;
    const t = window.setTimeout(() => setTeaser(true), 5000);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  function dismissTeaser() {
    setTeaser(false);
    sessionStorage.setItem(GREETED_KEY, "1");
  }

  function openChat() {
    dismissTeaser();
    setOpen(true);
  }

  function closeChat() {
    setOpen(false);
    launcherRef.current?.focus();
  }

  function ask(question: string) {
    const text = question.trim();
    if (!text || typing) return;

    setMessages((m) => [...m, { id: nextId.current++, from: "user", text }]);
    setInput("");
    setTyping(true);

    // A short pause so the answer reads as a reply rather than an instant dump.
    const delay = 450 + Math.min(text.length * 12, 600);
    timers.current.push(
      window.setTimeout(() => {
        setMessages((m) => [...m, { id: nextId.current++, from: "bot", ...reply(text, knowledge) }]);
        setTyping(false);
      }, delay),
    );
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    ask(input);
  }

  const last = messages[messages.length - 1];

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3 print:hidden">
      <AnimatePresence>
        {open && (
          <motion.section
            key="panel"
            role="dialog"
            aria-label={t.name}
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.2, 0.7, 0.2, 1] }}
            onKeyDown={(e) => e.key === "Escape" && closeChat()}
            className="flex h-[min(34rem,calc(100dvh-7.5rem))] w-[min(23.5rem,calc(100vw-2.5rem))] origin-bottom-right flex-col overflow-hidden rounded-lg border border-rule bg-paper shadow-[0_24px_60px_-20px_rgb(24_32_74/0.45)]"
          >
            <header className="flex items-center gap-3 bg-gradient-brand px-4 py-3 text-white">
              <Mascot className="h-11 w-11 ring-2 ring-white" />
              <div className="min-w-0 flex-1">
                <p className="font-semibold leading-tight">{t.name}</p>
                <p className="text-[0.8125rem] text-white/75">{t.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={closeChat}
                aria-label={t.closePanel}
                className="rounded-md p-1.5 hover:bg-white/15 focus-visible:outline-white"
              >
                <X className="h-5 w-5" />
              </button>
            </header>

            <div
              ref={listRef}
              aria-live="polite"
              className="flex-1 space-y-4 overflow-y-auto px-4 py-4"
            >
              {messages.map((m) =>
                m.from === "user" ? (
                  <div key={m.id} className="flex justify-end">
                    <p className="max-w-[85%] rounded-lg rounded-br-sm bg-cobalt px-3.5 py-2.5 text-[0.9375rem] leading-relaxed text-white">
                      {m.text}
                    </p>
                  </div>
                ) : (
                  <div key={m.id} className="flex items-end gap-2">
                    <Mascot className="h-7 w-7" />
                    <div className="max-w-[85%] rounded-lg rounded-bl-sm border border-rule bg-white px-3.5 py-2.5 text-[0.9375rem] leading-relaxed">
                      <p className="whitespace-pre-line">{m.text}</p>
                      {m.links && (
                        <div className="mt-2 flex flex-col items-start gap-1">
                          {m.links.map((link) => (
                            <Link
                              key={link.href}
                              href={link.href}
                              onClick={() => setOpen(false)}
                              className="font-semibold text-cobalt underline underline-offset-4 hover:text-cobalt-deep"
                            >
                              {link.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ),
              )}

              {typing && (
                <div className="flex items-end gap-2" aria-label={t.typing}>
                  <Mascot className="h-7 w-7" />
                  <div className="flex gap-1 rounded-lg rounded-bl-sm border border-rule bg-white px-3.5 py-3.5">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="typing-dot h-1.5 w-1.5 rounded-full bg-muted"
                        style={{ animationDelay: `${i * 0.15}s` }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {!typing && last.from === "bot" && last.suggestions && (
                <div className="flex flex-wrap gap-2 pl-9">
                  {last.suggestions.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => ask(s)}
                      className="rounded-full border border-cobalt/40 bg-white px-3 py-1.5 text-sm text-cobalt hover:border-cobalt hover:bg-wash"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-rule bg-white p-3">
              <label htmlFor="chat-input" className="sr-only">
                {t.inputLabel}
              </label>
              <input
                id="chat-input"
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={300}
                autoComplete="off"
                placeholder={t.placeholder}
                className="min-w-0 flex-1 rounded-md border border-rule bg-paper px-3 py-2.5 text-[0.9375rem] placeholder:text-muted/70"
              />
              <button
                type="submit"
                disabled={!input.trim() || typing}
                aria-label={t.send}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-cobalt text-white hover:bg-cobalt-deep disabled:opacity-40"
              >
                <SendHorizontal className="h-5 w-5" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-3">
        <AnimatePresence>
          {teaser && !open && (
            <motion.div
              key="teaser"
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 8 }}
              className="relative flex items-center gap-2 rounded-lg border border-rule bg-white py-2.5 pl-3.5 pr-2 text-[0.9375rem] shadow-lg"
            >
              <button type="button" onClick={openChat} className="text-left">
                {t.teaser}
              </button>
              <button
                type="button"
                onClick={dismissTeaser}
                aria-label={t.hideTeaser}
                className="rounded p-1 text-muted hover:bg-wash hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          ref={launcherRef}
          type="button"
          onClick={() => (open ? closeChat() : openChat())}
          aria-label={open ? t.close : t.open}
          aria-expanded={open}
          className={cn(
            "flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border-[3px] border-white bg-wash shadow-[0_12px_30px_-8px_rgb(51_70_240/0.5)] transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0",
          )}
        >
          <Mascot className="h-full w-full" />
        </button>
      </div>
    </div>
  );
}
