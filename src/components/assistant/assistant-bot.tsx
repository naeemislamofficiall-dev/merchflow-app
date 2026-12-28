"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import { getReply, QUICK_QUESTIONS, type Reply } from "./assistant-knowledge";
import styles from "./assistant-bot.module.css";

type Message = { role: "bot" | "user"; text: string; links?: Reply["links"] };

const GREETING: Message = {
  role: "bot",
  text: "Hi! I'm your MERCHFLOW guide. Ask me how to set up the project, fix login, or find a page.",
};

const BUBBLE_TEXT = "Hi! I'm your MERCHFLOW guide 👋";
const INTRO_MS = 2600;
const LOADER_WAIT_MS = 2000;

export function AssistantBot() {
  // "intro" = big in the middle and waving. "corner" = normal size, bottom-right.
  const [phase, setPhase] = useState<"intro" | "corner">("intro");
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const endRef = useRef<HTMLDivElement>(null);
  const intro = phase === "intro";

 useEffect(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const start = () => setTimeout(() => setReady(true), reduce ? 0 : LOADER_WAIT_MS);
  if (document.readyState === "complete") {
    const t = start();
    return () => clearTimeout(t);
  }
  const onLoad = () => start();
  window.addEventListener("load", onLoad, { once: true });
  return () => window.removeEventListener("load", onLoad);
}, []);

useEffect(() => {
  if (!ready) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const t = setTimeout(() => setPhase("corner"), reduce ? 0 : INTRO_MS);
  return () => clearTimeout(t);
}, [ready]);

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, open]);

  function ask(question: string) {
    const text = question.trim();
    if (!text) return;
    const reply = getReply(text);
    setMessages((prev) => [
      ...prev,
      { role: "user", text },
      { role: "bot", text: reply.text, links: reply.links },
    ]);
    setInput("");
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    ask(input);
  }

  function handleMove(e: MouseEvent<HTMLButtonElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 24;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -24;
    setTilt({ x, y });
  }

  function handleClick() {
    // During the intro, one click jumps straight to the corner
    if (intro) {
      setPhase("corner");
      return;
    }
    setOpen((v) => !v);
  }

  const pathname = usePathname();

  if (pathname === "/login" || !ready) return null;

  return (
    <>
      <div className={`${styles.bubble} ${intro ? styles.bubbleOn : ""}`}>{BUBBLE_TEXT}</div>

      <div className={`${styles.wrap} ${intro ? styles.center : styles.corner}`}>
        {open && !intro && (
          <div
              style={{ height: "min(440px, calc(100vh - 170px))" }}
              className="absolute bottom-full right-0 mb-2 flex w-[320px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
            >
            <div className="flex items-center justify-between bg-[#0b2a5b] px-4 py-3 text-white">
              <div>
                <p className="text-sm font-semibold">MERCHFLOW Guide</p>
                <p className="text-xs text-blue-100">Setup, pages and features</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="rounded px-2 text-lg hover:bg-white/10"
              >
                ×
              </button>
            </div>

            <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-3 text-sm">
              {messages.map((m, i) => (
                <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
                  <div
                    className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3 py-2 ${
                      m.role === "user" ? "bg-[#0b2a5b] text-white" : "bg-slate-100 text-slate-800"
                    }`}
                  >
                    {m.text}
                    {m.links && m.links.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {m.links.map((l) => (
                          <Link
                            key={l.href}
                            href={l.href}
                            className="rounded-full border border-blue-200 bg-white px-2 py-0.5 text-xs text-blue-700 hover:bg-blue-50"
                          >
                            {l.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              <div ref={endRef} />
            </div>

            <div className="flex flex-wrap gap-1.5 border-t border-slate-100 p-2">
              {QUICK_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => ask(q)}
                  className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-700 hover:bg-slate-200"
                >
                  {q}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="flex gap-2 border-t border-slate-100 p-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your question..."
                className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
              />
              <button type="submit" className="rounded-lg bg-[#0b2a5b] px-3 py-2 text-sm text-white">
                Send
              </button>
            </form>
          </div>
        )}

        <button
          type="button"
          onClick={handleClick}
          onMouseMove={handleMove}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          aria-label="Open MERCHFLOW guide"
          className="block"
        >
          <span className={styles.float}>
            <span className={intro ? styles.wave : undefined}>
              <img
                src="/assistant-bot.png"
                alt="MERCHFLOW guide robot"
                width={120}
                height={120}
                className="h-120px w-120px object-contain transition-transform duration-150 ease-out"
                style={{
                  transform: `perspective(500px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
                }}
              />
            </span>
          </span>
        </button>
      </div>
    </>
  );
}
