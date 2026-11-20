"use client";
import Link from "next/link";
import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/data/site";

const filters = [
  { id: "all", label: "All businesses" },
  { id: "infrastructure", label: "Infrastructure", slugs: ["infrafocus"] },
  { id: "software", label: "Software", slugs: ["softfocus", "softsolutions"] },
  { id: "security", label: "Cybersecurity", slugs: ["smartfocus"] },
  { id: "connectivity", label: "Connectivity", slugs: ["connectfocus"] },
];

export default function BusinessFilter(){
  const [active, setActive] = useState("all");

  const visible = useMemo(() => {
    const f = filters.find(x => x.id === active);
    if (!f || !("slugs" in f) || !f.slugs) return site.businesses;
    return site.businesses.filter(b => (f.slugs as string[]).includes(b.slug));
  }, [active]);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter businesses by discipline">
        {filters.map(f => {
          const isActive = active === f.id;
          const count = "slugs" in f && f.slugs ? f.slugs.length : site.businesses.length;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setActive(f.id)}
              aria-pressed={isActive}
              aria-label={`${f.label} (${count})`}
              className={`rounded-full border px-4 py-2 text-[12.5px] font-semibold transition ${
                isActive
                  ? "border-[#010ed0] bg-[#010ed0] text-white shadow-[0_8px_20px_-12px_rgba(1,14,208,.8)]"
                  : "border-slate-300 bg-white text-slate-600 hover:border-[#010ed0] hover:text-[#010ed0]"
              }`}
            >
              {f.label}
              <span className={`ml-1.5 text-[11px] ${isActive ? "text-white/70" : "text-slate-400"}`}>{count}</span>
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-[13px] text-slate-500" aria-live="polite">
        Showing {visible.length} of {site.businesses.length} businesses
      </p>

      <motion.div layout className="mt-6 grid gap-5 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visible.map(b => (
            <motion.div
              key={b.slug}
              layout
              initial={{ opacity: 0, y: 12, scale: .98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: .98 }}
              transition={{ duration: .28, ease: [.22, 1, .36, 1] }}
            >
              <Link href={`/businesses/${b.slug}`} className="card group flex h-full flex-col overflow-hidden">
                <div className="logo-surface flex h-32 items-center justify-center border-b border-slate-100 px-6">
                  <Image src={b.logo} alt={b.name} width={280} height={80} className="max-h-14 w-auto object-contain"/>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <p className="text-[10px] font-bold uppercase tracking-[.14em] text-[#010ed0]">{b.theme}</p>
                  <h2 className="mt-2 font-display text-xl font-bold">{b.name}</h2>
                  <p className="mt-2 flex-1 text-[14px] leading-relaxed text-slate-600">{b.desc}</p>
                  <span className="mt-5 text-[13px] font-bold text-[#010ed0]">Learn more →</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
