"use client";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Route transition overlay.
 *
 * Hard guarantees:
 *  - Clicking a link to the page you are already on does NOT show the overlay.
 *  - Every appearance has a hard 1.4s timeout that hides it, so it can never stick.
 *  - Any pathname change immediately completes and hides it.
 */
export default function RoutePreloader(){
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  const [pct, setPct] = useState(0);
  const first = useRef(true);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const safetyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = useCallback(() => {
    if (hideTimer.current) { clearTimeout(hideTimer.current); hideTimer.current = null; }
    if (safetyTimer.current) { clearTimeout(safetyTimer.current); safetyTimer.current = null; }
  }, []);

  const finish = useCallback(() => {
    setPct(100);
    if (hideTimer.current) clearTimeout(hideTimer.current);
    if (safetyTimer.current) { clearTimeout(safetyTimer.current); safetyTimer.current = null; }
    hideTimer.current = setTimeout(() => setShow(false), 200);
  }, []);

  // Hide whenever the route actually changes.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    finish();
  }, [pathname, finish]);

  // Fake progress that never reaches 100 until we finish.
  useEffect(() => {
    if (!show) return;
    const iv = setInterval(() => {
      setPct(p => (p < 88 ? Math.min(p + Math.random() * 16, 88) : p));
    }, 90);
    return () => clearInterval(iv);
  }, [show]);

  // Click interceptor: only show for real navigations to a different route.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      const a = (e.target as HTMLElement).closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;

      const href = a.getAttribute("href") || "";
      if (!href.startsWith("/") || href.startsWith("//")) return;

      let url: URL;
      try { url = new URL(href, window.location.origin); } catch { return; }

      // Same page (including hash-only) → no overlay at all.
      if (url.pathname === pathname) return;

      clearTimers();
      setPct(8);
      setShow(true);

      // Safety net: no matter what happens to navigation, hide within 1.4s.
      safetyTimer.current = setTimeout(finish, 1400);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [pathname, finish, clearTimers]);

  useEffect(() => clearTimers, [clearTimers]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center gap-5 bg-white/95 text-[#071033] backdrop-blur"
        >
          <div className="logo-surface float rounded-2xl border border-slate-200 p-4 shadow-xl">
            <Image src="/logo.png" alt="Focus Group" width={200} height={54} priority className="h-11 w-auto object-contain" />
          </div>
          <p className="text-[11px] font-bold uppercase tracking-[.2em] text-slate-500">Loading {pathname || "/"}</p>
          <div className="h-1 w-64 overflow-hidden rounded-full bg-slate-100">
            <div className="h-full bg-[#010ed0] transition-all" style={{ width: `${pct}%` }} />
          </div>
          <p className="text-sm text-slate-600">{Math.floor(pct)}%</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
