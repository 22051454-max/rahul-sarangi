"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  greeting,
  MAX_MESSAGE_LENGTH,
  suggestions,
  type ChatLink,
  type ChatMessage,
  type ChatReply,
} from "@/lib/chatbot";

type Entry = ChatMessage & { link?: ChatLink; failed?: boolean };

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);

  const returnFocus = useRef(false);

  const close = () => {
    returnFocus.current = true;
    setOpen(false);
  };

  // The launcher is hidden while the chat is open, so refocus it after it's back
  useEffect(() => {
    if (open || !returnFocus.current) return;
    returnFocus.current = false;
    launcher.current?.focus({ preventScroll: true });
  }, [open]);

  // On phones the panel fills the screen, so size it to the area left above
  // the on-screen keyboard and stop the page scrolling behind it.
  useEffect(() => {
    if (!open) return;
    const phone = window.matchMedia("(max-width: 600px)").matches;
    if (!phone) input.current?.focus();

    const viewport = window.visualViewport;
    const fit = () => {
      panel.current?.style.setProperty("--vh", `${viewport?.height ?? window.innerHeight}px`);
      panel.current?.style.setProperty("--top", `${viewport?.offsetTop ?? 0}px`);
    };
    fit();
    viewport?.addEventListener("resize", fit);
    viewport?.addEventListener("scroll", fit);
    if (phone) document.documentElement.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      viewport?.removeEventListener("resize", fit);
      viewport?.removeEventListener("scroll", fit);
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [entries, busy, open]);

  const send = async (text: string) => {
    const question = text.trim();
    if (!question || busy) return;
    const next: Entry[] = [...entries, { role: "user", content: question }];
    setEntries(next);
    setDraft("");
    setBusy(true);
    let answer: Entry;
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          messages: next.filter((e) => !e.failed).map(({ role, content }) => ({ role, content })),
        }),
      });
      const data = (await res.json()) as ChatReply & { error?: string };
      answer = res.ok
        ? { role: "assistant", content: data.reply, link: data.link }
        : { role: "assistant", content: data.error ?? "Something went wrong. Please try again.", failed: true };
    } catch {
      answer = { role: "assistant", content: "I couldn't connect. Check your internet and try again.", failed: true };
    }
    setEntries([...next, answer]);
    setBusy(false);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    send(draft);
  };

  return (
    <>
      <button
        className="chat-open"
        ref={launcher}
        aria-label="Open chat"
        aria-expanded={open}
        hidden={open}
        onClick={() => setOpen(true)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 4h18v13H10l-5 4v-4H3z" />
        </svg>
        <span>Ask about Rahul</span>
      </button>

      {open && (
        <div className="chat" ref={panel} role="dialog" aria-label="Chat about Rahul Sarangi">
          <div className="chat-head">
            <div>
              <b>Ask about Rahul</b>
              <small>Automated assistant</small>
            </div>
            <button aria-label="Close chat" onClick={close}>
              ×
            </button>
          </div>

          <div className="chat-log" ref={log} role="log" aria-live="polite">
            <p className="msg bot">{greeting}</p>
            {entries.map((entry, i) => (
              <div key={i} className={`msg ${entry.role === "user" ? "me-msg" : "bot"}`}>
                {entry.content}
                {entry.link && (
                  <a
                    href={entry.link.href}
                    {...(entry.link.href.startsWith("#")
                      ? { onClick: () => setOpen(false) }
                      : { target: "_blank", rel: "noopener" })}
                  >
                    {entry.link.label}
                  </a>
                )}
              </div>
            ))}
            {busy && (
              <div className="msg bot typing" aria-label="Typing">
                <i />
                <i />
                <i />
              </div>
            )}
            {entries.length === 0 && (
              <div className="chat-ideas">
                {suggestions.map((s) => (
                  <button key={s} onClick={() => send(s)}>
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form className="chat-form" onSubmit={onSubmit}>
            <input
              ref={input}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              maxLength={MAX_MESSAGE_LENGTH}
              placeholder="Type your question"
              aria-label="Your question"
              autoComplete="off"
              enterKeyHint="send"
            />
            <button type="submit" aria-label="Send" disabled={busy || !draft.trim()}>
              ↑
            </button>
          </form>
        </div>
      )}
    </>
  );
}
