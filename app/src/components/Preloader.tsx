"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function Preloader(){
  const [done,setDone]=useState(false);
  const [pct,setPct]=useState(0);
  useEffect(()=>{
    const t=setInterval(()=>setPct(p=>{ if(p>=100){clearInterval(t); setTimeout(()=>setDone(true),350); return 100;} return p+Math.random()*14;}),90);
    return ()=>clearInterval(t);
  },[]);
  if(done) return null;
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#04061a] text-white transition-opacity duration-500">
      <div className="grid-bg absolute inset-0 opacity-40"/>
      <div className="relative flex flex-col items-center gap-6 px-6 text-center">
        <div className="float rounded-2xl bg-white p-4 glow">
          <Image src="/logo.png" alt="Focus Group Limited" width={220} height={60} priority className="h-12 w-auto object-contain"/>
        </div>
        <p className="tracking-[.35em] text-xs uppercase text-white/70">Simplifying IT for a complex world</p>
        <div className="h-1.5 w-64 overflow-hidden rounded-full bg-white/15"><div className="h-full bg-[#010ed0] transition-all" style={{width:`${Math.min(pct,100)}%`}}/></div>
        <p className="text-sm text-white/80">{Math.floor(Math.min(pct,100))}% — Initialising Focus Group…</p>
      </div>
    </div>
  );
}
