"use client";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { site } from "@/data/site";

/**
 * Accordion with search and expand-all.
 *
 * Multiple answers can be open at once — people compare answers rather than
 * reading one at a time — and the search filters on both question and answer.
 */
export default function FaqList({ searchable = false }: { searchable?: boolean }){
  const [open, setOpen] = useState<number[]>([0]);
  const [query, setQuery] = useState("");

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return site.faqs.map((f, i) => ({ ...f, i }));
    return site.faqs
      .map((f, i) => ({ ...f, i }))
      .filter(f => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q));
  }, [query]);

  const allOpen = items.length > 0 && items.every(f => open.includes(f.i));

  function toggle(i: number){
    setOpen(prev => prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i]);
  }

  function toggleAll(){
    if (allOpen) setOpen([]);
    else setOpen(site.faqs.map((_, i) => i));
  }

  return (
    <div>
      {searchable && (
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="relative flex-1">
            <span className="sr-only">Search frequently asked questions</span>
            <input
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search questions…"
              className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#010ed0] focus:ring-2 focus:ring-[#010ed0]/10"
            />
            <span aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <circle cx="11" cy="11" r="7"/>
                <path d="m20 20-3.5-3.5"/>
              </svg>
            </span>
          </label>
          <button
            type="button"
            onClick={toggleAll}
            className="rounded-xl border border-slate-300 px-4 py-3 text-[12.5px] font-bold text-[#071033] transition hover:border-[#d02010] hover:text-[#d02010]"
          >
            {allOpen ? "Collapse all" : "Expand all"}
          </button>
        </div>
      )}

      {items.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
          <p className="text-[15px] font-semibold text-[#071033]">No answer matched “{query}”.</p>
          <p className="mt-1 text-[13.5px] text-slate-600">Ask us directly and we will answer within one business day.</p>
          <Link href="/contact" className="btn btn-primary mt-4 !px-4 !py-2.5 !text-[13px]">Ask a question</Link>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map(f => {
            const isOpen = open.includes(f.i);
            return (
              <div key={f.q} className={`overflow-hidden rounded-xl border bg-white transition-colors ${isOpen ? "border-[#010ed0]/40" : "border-slate-200"}`}>
                <h3>
                  <button
                    onClick={() => toggle(f.i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${f.i}`}
                    id={`faq-button-${f.i}`}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left text-[15px] font-semibold transition hover:bg-slate-50/70"
                  >
                    {f.q}
                    <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition ${isOpen ? "bg-[#010ed0] text-white" : "bg-slate-100 text-[#010ed0]"}`}>
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${f.i}`}
                      role="region"
                      aria-labelledby={`faq-button-${f.i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: .28, ease: [.22, 1, .36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-[14px] leading-relaxed text-slate-600">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
