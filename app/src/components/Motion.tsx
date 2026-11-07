"use client";
import { motion, useInView, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export function Reveal({children, delay=0, y=28}:{children:React.ReactNode, delay?:number, y?:number}){
  return <motion.div initial={{opacity:0, y}} whileInView={{opacity:1, y:0}} viewport={{once:false, margin:"-60px"}} transition={{duration:.7, delay, ease:[.22,1,.36,1]}}>{children}</motion.div>;
}
export function Counter({to, suffix=""}:{to:number, suffix?:string}){
  const ref=useRef<HTMLSpanElement>(null); const inView=useInView(ref,{once:false}); const [v,setV]=useState(0);
  useEffect(()=>{ if(!inView) return; const c=animate(0,to,{duration:2, ease:"easeOut", onUpdate:x=>setV(Math.round(x))}); return ()=>c.stop(); },[inView,to]);
  return <span ref={ref}>{v}{suffix}</span>;
}
export function Marquee({items}:{items:string[]}){
  const row=[...items,...items];
  return <div className="overflow-hidden border-y border-white/10 bg-white/5 py-3"><div className="marquee flex gap-8 whitespace-nowrap text-sm tracking-[.25em] uppercase text-white/80">{row.map((t,i)=><span key={i}>{t} ✦</span>)}</div></div>;
}
export function TiltCard({children}:{children:React.ReactNode}){
  const ref=useRef<HTMLDivElement>(null);
  const move=(e:React.MouseEvent)=>{const r=ref.current!.getBoundingClientRect(); const x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5; ref.current!.style.transform=`perspective(900px) rotateY(${x*10}deg) rotateX(${-y*10}deg) translateY(-4px)`;};
  const reset=()=>{ref.current!.style.transform="";};
  return <div ref={ref} onMouseMove={move} onMouseLeave={reset} className="transition-transform duration-200 will-change-transform">{children}</div>;
}
export function LiveBadge(){
  const [t,setT]=useState("");
  useEffect(()=>{const f=()=>setT(new Date().toLocaleTimeString("en-NG",{timeZone:"Africa/Lagos"})); f(); const i=setInterval(f,1000); return ()=>clearInterval(i);},[]);
  return <span className="inline-flex items-center gap-2 rounded-full bg-emerald-400/15 px-3 py-1 text-xs text-emerald-300"><span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"/> LIVE — Lagos {t} WAT</span>;
}
