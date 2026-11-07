"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
export default function Preloader(){
  const [done,setDone]=useState(false); const [pct,setPct]=useState(0);
  useEffect(()=>{ const t=setInterval(()=>setPct(p=>{ if(p>=100){clearInterval(t); setTimeout(()=>setDone(true),320); return 100;} return p+Math.random()*13;}),85); return ()=>clearInterval(t); },[]);
  if(done) return null;
  return <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white">
    <div className="flex flex-col items-center gap-6 px-6 text-center">
      <div className="float rounded-2xl border bg-white p-5 shadow-[0_20px_60px_rgba(7,16,51,.12)]"><Image src="/logo.png" alt="Focus Group Limited" width={240} height={64} priority className="h-14 w-auto object-contain"/></div>
      <p className="text-[11px] font-bold tracking-[.25em] uppercase text-slate-500">Simplifying IT for a complex world</p>
      <div className="h-1 w-72 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-[#010ed0] transition-all" style={{width:`${Math.min(pct,100)}%`}}/></div>
      <p className="text-sm font-medium text-slate-600">{Math.floor(Math.min(pct,100))}%</p>
    </div></div>;
}
