"use client";
import { motion, useInView, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";
export function Reveal({children, delay=0, y=24}:{children:React.ReactNode, delay?:number, y?:number}){
  return <motion.div initial={{opacity:0, y}} whileInView={{opacity:1, y:0}} viewport={{once:true, margin:"-40px"}} transition={{duration:.65, delay, ease:[.22,1,.36,1]}}>{children}</motion.div>;
}
export function Counter({to, suffix=""}:{to:number, suffix?:string}){
  const ref=useRef<HTMLSpanElement>(null); const inView=useInView(ref,{once:true}); const [v,setV]=useState(0);
  useEffect(()=>{ if(!inView) return; const c=animate(0,to,{duration:1.8, ease:"easeOut", onUpdate:x=>setV(Math.round(x))}); return ()=>c.stop(); },[inView,to]);
  return <span ref={ref}>{v.toLocaleString()}{suffix}</span>;
}
export function Marquee({items}:{items:string[]}){
  const row=[...items,...items];
  return <div className="overflow-hidden border-y bg-slate-50 py-4"><div className="marquee-track flex gap-10 whitespace-nowrap text-[13px] font-bold tracking-[.18em] uppercase text-slate-500">{row.map((t,i)=><span key={i} className="flex items-center gap-10">{t}<span className="text-[#010ed0]">•</span></span>)}</div></div>;
}
export function LiveBadge(){
  const [t,setT]=useState("");
  useEffect(()=>{const f=()=>setT(new Date().toLocaleTimeString("en-NG",{timeZone:"Africa/Lagos",hour:"2-digit",minute:"2-digit",second:"2-digit"})); f(); const i=setInterval(f,1000); return ()=>clearInterval(i);},[]);
  return <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"/> LIVE Lagos {t}</span>;
}
