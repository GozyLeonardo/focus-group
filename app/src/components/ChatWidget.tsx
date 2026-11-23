"use client";
import { useEffect, useRef, useState } from "react";

type Msg = { role: "user" | "assistant"; content: string };

export default function ChatWidget(){
  const [open, setOpen] = useState(false);
  const [consented, setConsented] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [agree, setAgree] = useState(false);
  const [formError, setFormError] = useState("");
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages, open, busy]);

  async function send(text: string){
    const clean = text.trim();
    if (!clean || busy) return;
    setMessages(m => [...m, { role: "user", content: clean }]);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, messages: [...messages, { role: "user", content: clean }].map(m => ({ role: m.role, content: m.content })) }),
      });
      const data = await res.json();
      setMessages(m => [...m, { role: "assistant", content: data.reply || "For further information, please reach out to the team." }]);
    } catch {
      setMessages(m => [...m, { role: "assistant", content: "For further information, please reach out to the team." }]);
    } finally {
      setBusy(false);
    }
  }

  function startChat(e: React.FormEvent){
    e.preventDefault();
    if (!name.trim() || !email.trim()) { setFormError("Please add your name and email."); return; }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) { setFormError("Please enter a valid email."); return; }
    if (!agree) { setFormError("Please tick the privacy notice to continue."); return; }
    setFormError("");
    setConsented(true);
    setMessages([{ role: "assistant", content: "Hello. I am the Focus Group AI support assistant. How can I help you today?" }]);
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="flex h-[520px] w-[calc(100vw-2.5rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-100 bg-[#071033] px-4 py-3 text-white">
            <div>
              <p className="text-[13px] font-bold">Focus Group support</p>
              <p className="text-[11px] text-white/70">AI assistant · we reply within one business day</p>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chat" className="rounded-md px-2 py-1 text-white/80 hover:text-white">✕</button>
          </div>

          {!consented ? (
            <form onSubmit={startChat} className="flex flex-1 flex-col gap-3 overflow-y-auto p-4">
              <p className="text-[13px] leading-relaxed text-slate-600">Before we start, tell us how to reach you. Your details stay with Focus Group.</p>
              <label className="text-[11px] font-semibold text-slate-500">Name
                <input value={name} onChange={e => setName(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-[14px] outline-none focus:border-[#201060]" placeholder="Your name" />
              </label>
              <label className="text-[11px] font-semibold text-slate-500">Email
                <input value={email} onChange={e => setEmail(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-[14px] outline-none focus:border-[#201060]" placeholder="you@company.com" />
              </label>
              <label className="flex items-start gap-2 text-[12px] leading-relaxed text-slate-500">
                <input type="checkbox" checked={agree} onChange={e => setAgree(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[#201060]" />
                <span>I agree to Focus Group storing my name and email to answer my enquiry. Read our data handling in the client-support section.</span>
              </label>
              {formError && <p className="text-[12px] font-semibold text-red-600">{formError}</p>}
              <button type="submit" className="btn btn-primary mt-1 w-full">Start chat</button>
            </form>
          ) : (
            <>
              <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4">
                {messages.map((m, i) => (
                  <div key={i} className={`max-w-[85%] rounded-xl px-3 py-2 text-[13.5px] leading-relaxed ${m.role === "user" ? "ml-auto bg-[#201060] text-white" : "bg-slate-100 text-slate-700"}`}>
                    {m.content}
                  </div>
                ))}
                {busy && <div className="text-[12px] text-slate-400">…</div>}
              </div>
              <form onSubmit={e => { e.preventDefault(); send(input); }} className="flex gap-2 border-t border-slate-100 p-3">
                <input
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-[14px] outline-none focus:border-[#201060]"
                  placeholder="Type your message…"
                  aria-label="Message"
                />
                <button type="submit" disabled={busy || !input.trim()} className="btn btn-primary !px-4 !py-2 disabled:opacity-50">Send</button>
              </form>
            </>
          )}
        </div>
      )}

      <button
        onClick={() => setOpen(o => !o)}
        aria-label={open ? "Close chat" : "Chat with Focus Group"}
        className="flex items-center gap-2 rounded-full bg-[#201060] px-5 py-3 text-[14px] font-semibold text-white shadow-lg transition hover:bg-[#071033]"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
        Chat
      </button>
    </div>
  );
}
