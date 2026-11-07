"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export default function RoutePreloader(){
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  const [pct, setPct] = useState(0);
  const first = useRef(true);

  // Show on EVERY pathname change (every link entrance), except very first mount which is handled by Preloader
  useEffect(()=>{
    if(first.current){ first.current=false; return; }
    setShow(true); setPct(0);
    const iv = setInterval(()=> setPct(p=> Math.min(p + Math.random()*22, 92)), 90);
    const to = setTimeout(()=>{ setPct(100); setTimeout(()=> setShow(false), 280); }, 750);
    return ()=>{ clearInterval(iv); clearTimeout(to); };
  },[pathname]);

  // Also show on any internal link click (instant feedback even on same-path / back)
  useEffect(()=>{
    const onClick = (e: MouseEvent)=>{
      const a = (e.target as HTMLElement).closest?.("a[href]") as HTMLAnchorElement | null;
      if(!a) return;
      const href = a.getAttribute("href") || "";
      if(href.startsWith("/") && !href.startsWith("//")){ setShow(true); setPct(8); }
    };
    document.addEventListener("click", onClick);
    return ()=> document.removeEventListener("click", onClick);
  },[]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div key="route-preloader" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0, transition:{duration:.3}}} className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#04061a]/95 text-white backdrop-blur-md">
          <div className="grid-bg absolute inset-0 opacity-40"/>
          <motion.div initial={{scale:.85, y:16}} animate={{scale:1, y:0}} transition={{type:"spring", stiffness:220, damping:18}} className="relative flex flex-col items-center gap-5 text-center">
            <div className="float rounded-2xl bg-white p-4 glow animate-glow">
              <Image src="/logo.png" alt="Focus Group Limited" width={220} height={60} priority className="h-12 w-auto object-contain"/>
            </div>
            <p className="tracking-[.3em] text-[11px] uppercase text-white/70">Loading {pathname || "/"}</p>
            <div className="h-1.5 w-64 overflow-hidden rounded-full bg-white/15">
              <div className="h-full aurora transition-all duration-150" style={{width:`${pct}%`}}/>
            </div>
            <p className="text-sm text-white/80">{Math.floor(pct)}% — Navigating…</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
