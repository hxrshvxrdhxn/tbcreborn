"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { answer, type KbEntry } from "@/lib/assistant";
import { track } from "@/lib/track";

type Msg = { role: "user" | "bot"; text: string; entry?: KbEntry | null };

const HIDDEN = ["/admin", "/blog-admin"];
const SUGGESTED = ["Is my data safe?", "How much does it cost?", "Can I see a demo?", "Does it work with Tally?"];
const WA = "https://wa.me/919354784377?text=";

export default function BrainAssistant() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      role: "bot",
      text: "Hi. I answer questions about TBC from this website, and I show the page each answer comes from. If I don't know, I'll say so.",
    },
  ]);
  const listRef = useRef<HTMLDivElement>(null);

  // Phones have no floating button (it covered page content); the menu's "Ask us a question" opens the chat instead.
  useEffect(() => {
    const openFromMenu = () => {
      setOpen(true);
      track("assistant_open", { from: "menu" });
    };
    window.addEventListener("tbc:open-assistant", openFromMenu);
    return () => window.removeEventListener("tbc:open-assistant", openFromMenu);
  }, []);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs]);

  if (HIDDEN.some((p) => pathname.startsWith(p))) return null;

  const ask = (q: string) => {
    const question = q.trim().slice(0, 300);
    if (!question) return;
    const entry = answer(question);
    track("assistant_question", { answered: !!entry, topic: entry?.id ?? "unknown" });
    setMsgs((m) => [
      ...m,
      { role: "user", text: question },
      entry
        ? { role: "bot", text: entry.a, entry }
        : {
            role: "bot",
            text: "That isn't covered on this website, so I won't guess. Ask Harsh directly on WhatsApp and you'll get a reply from a person.",
            entry: null,
          },
    ]);
    setInput("");
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen((o) => !o);
          if (!open) track("assistant_open");
        }}
        aria-label={open ? "Close the TBC assistant" : "Ask the TBC assistant"}
        aria-expanded={open}
        className="fixed z-50 right-6 bottom-40 hidden md:flex items-center gap-2 rounded-full bg-forest text-white shadow-lg px-4 h-12 font-display font-semibold text-[14px] hover:opacity-95 transition"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" />
        </svg>
        {open ? "Close" : "Ask us"}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="TBC assistant"
          className="fixed z-50 right-3 md:right-6 bottom-[5.5rem] md:bottom-56 w-[calc(100vw-1.5rem)] max-w-[380px] max-h-[70vh] flex flex-col rounded-2xl bg-white border border-light-grey shadow-2xl overflow-hidden"
        >
          <div className="bg-forest text-white px-4 py-3 flex items-start justify-between gap-3">
            <div>
              <p className="font-display font-semibold text-[15px]">TBC assistant</p>
              <p className="text-[12px] opacity-80">Answers from this website, with the source. No guessing.</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close the TBC assistant"
              className="md:hidden w-8 h-8 -mr-1 flex items-center justify-center text-white/80 hover:text-white"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <div ref={listRef} className="flex-1 overflow-y-auto px-4 py-3 space-y-3 text-[14px]">
            {msgs.map((m, i) => (
              <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
                <div
                  className={
                    m.role === "user"
                      ? "bg-forest text-white rounded-2xl rounded-br-sm px-3 py-2 max-w-[85%]"
                      : "bg-ivory text-ink rounded-2xl rounded-bl-sm px-3 py-2 max-w-[90%]"
                  }
                >
                  <p>{m.text}</p>
                  {m.entry && (
                    <Link
                      href={m.entry.href}
                      onClick={() => track("assistant_source_click", { topic: m.entry?.id })}
                      className="mt-1.5 inline-block text-[12px] font-semibold text-forest underline underline-offset-2"
                    >
                      Source: {m.entry.label} →
                    </Link>
                  )}
                  {m.entry === null && (
                    <a
                      href={WA + encodeURIComponent(msgs[i - 1]?.text || "Hi, I have a question about TBC")}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => track("click_whatsapp", { location: "assistant" })}
                      className="mt-1.5 inline-block text-[12px] font-semibold text-forest underline underline-offset-2"
                    >
                      Ask on WhatsApp →
                    </a>
                  )}
                </div>
              </div>
            ))}
            {msgs.length === 1 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {SUGGESTED.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => ask(s)}
                    className="rounded-full border border-light-grey px-3 py-1.5 text-[12px] text-ink hover:bg-ivory"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
            className="border-t border-light-grey p-2 flex gap-2"
          >
            <label htmlFor="tbc-assistant-input" className="sr-only">
              Your question
            </label>
            <input
              id="tbc-assistant-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={300}
              placeholder="Type your question"
              className="flex-1 rounded-lg border border-light-grey px-3 py-2 text-[14px] focus:outline-none focus:border-forest"
            />
            <button type="submit" className="rounded-lg bg-forest text-white px-3 text-[14px] font-semibold">
              Ask
            </button>
          </form>
          <Link
            href="/free-ai-brain-demo"
            onClick={() => track("assistant_demo_click")}
            className="block text-center text-[12px] py-2 bg-ivory text-forest font-semibold"
          >
            Want one of these trained on your company&rsquo;s data? Free demo →
          </Link>
        </div>
      )}
    </>
  );
}
