"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
export default function RoutePreloader(){
  const pathname=usePathname(); const [show,setShow]=useState(false); const [pct,setPct]=useState(0); const first=useRef(true);
  useEffect(()=>{ if(first.current){first.current=false; return;} setShow(true); setPct(0); const iv=setInterval(()=>setPct(p=>Math.min(p+Math.random()*24,92)),85); const to=setTimeout(()=>{setPct(100); setTimeout(()=>setShow(false),260);},720); return ()=>{clearInterval(iv); clearTimeout(to);}; },[pathname]);
  useEffect(()=>{ const onClick=(e:MouseEvent)=>{ const a=(e.target as HTMLElement).closest?.("a[href]") as HTMLAnchorElement|null; if(!a) return; const href=a.getAttribute("href")||""; if(href.startsWith("/")&&!href.startsWith("//")){setShow(true); setPct(10);} }; document.addEventListener("click",onClick); return ()=>document.removeEventListener("click",onClick); },[]);
  return <AnimatePresence>{show&&<motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0,transition:{duration:.25}}} className="fixed inset-0 z-[90] flex flex-col items-center justify-center gap-5 bg-white/95 backdrop-blur text-[#071033]"><div className="float rounded-2xl border bg-white p-4 shadow-xl"><Image src="/logo.png" alt="Focus Group" width={200} height={54} priority className="h-11 w-auto object-contain"/></div><p className="text-[11px] font-bold tracking-[.2em] uppercase text-slate-500">Loading {pathname||"/"}</p><div className="h-1 w-64 overflow-hidden rounded-full bg-slate-100"><div className="h-full bg-[#010ed0] transition-all" style={{width:`${pct}%`}}/></div><p className="text-sm text-slate-600">{Math.floor(pct)}%</p></motion.div>}</AnimatePresence>;
}
