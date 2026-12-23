"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Bot, Send, X } from "lucide-react";

const API = process.env.NEXT_PUBLIC_API_URL;
const WELCOME =
  "Hi! I am CaterPro Assistant. Tell me your event type, number of guests, budget and food preferences, and I will suggest the right package.";
const SUGGESTIONS = [
  "Birthday party for 80 guests, budget 40,000 BDT",
  "How does payment work?",
  "Suggest a wedding menu",
];

function renderText(text) {
  const parts = [];
  const re = /\[([^\]]+)\]\((\/packages\/[A-Za-z0-9]+)\)/g;
  let last = 0;
  let m;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(
      <Link key={m.index} href={m[2]} className="font-semibold text-primary underline">
        {m[1]}
      </Link>
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts.map((p, i) =>
    typeof p === "string" ? (
      <span key={`t${i}`}>{p.replace(/\*\*/g, "").replace(/^\* /gm, "• ")}</span>
    ) : (
      p
    )
  );
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{ role: "assistant", content: WELCOME }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, open]);

  const send = async (text) => {
    const content = text.trim();
    if (!content || loading) return;
    const next = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`${API}/api/ai/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || "The assistant is unavailable right now.");
      setMessages([...next, { role: "assistant", content: data.reply }]);
    } catch (e) {
      setError(e.message);
    }
    setLoading(false);
  };

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        aria-label="Open CaterPro Assistant"
        className="btn btn-primary btn-circle btn-lg fixed bottom-5 right-5 z-50 shadow-lg"
      >
        {open ? <X size={24} /> : <Bot size={26} />}
      </button>

      {open && (
        <div className="fixed bottom-24 right-4 z-50 flex h-[32rem] max-h-[75vh] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-box border border-base-300 bg-base-100 shadow-2xl">
          <div className="flex items-center gap-3 bg-primary px-4 py-3 text-primary-content">
            <Bot size={22} />
            <div>
              <p className="font-display font-semibold leading-tight">CaterPro Assistant</p>
              <p className="text-xs opacity-90">Find the right package for your event</p>
            </div>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3 py-2 text-sm ${
                    m.role === "user" ? "bg-primary text-primary-content" : "bg-base-200"
                  }`}
                >
                  {m.role === "assistant" ? renderText(m.content) : m.content}
                </div>
              </div>
            ))}

            {messages.length === 1 && (
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <button key={s} onClick={() => send(s)} className="btn btn-outline btn-xs h-auto py-1 text-left">
                    {s}
                  </button>
                ))}
              </div>
            )}

            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl bg-base-200 px-3 py-2">
                  <span className="loading loading-dots loading-sm" />
                </div>
              </div>
            )}
            {error && <p className="rounded-lg bg-error/10 p-2 text-xs text-error">{error}</p>}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex gap-2 border-t border-base-300 p-3"
          >
            <input
              className="input input-sm w-full"
              placeholder="Type your question..."
              value={input}
              maxLength={500}
              onChange={(e) => setInput(e.target.value)}
            />
            <button className="btn btn-primary btn-sm btn-square" disabled={loading || !input.trim()} aria-label="Send">
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}