"use client";
import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/**
 * Scroll reveal that cannot leave content invisible.
 *
 * The obvious implementation — reveal on intersection, once — has a failure
 * mode: if an element is scrolled past before the observer gets a chance to
 * fire (fast flick, or hydration landing late on a slow connection), the
 * intersection has already happened and will never happen again, so the
 * content stays at opacity 0 permanently.
 *
 * So we drive the trigger ourselves: on every animation frame that follows a
 * scroll we check whether the element's top has reached the fold. Anything at
 * or above the fold is revealed, which includes anything already scrolled
 * past. There is no path that leaves content hidden.
 */
export function Reveal({children, delay=0, y=22}:{children:React.ReactNode, delay?:number, y?:number}){
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const [instant, setInstant] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Honour the reader's motion preference: reveal instantly, no movement.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInstant(true);
      setShown(true);
      return;
    }

    let raf = 0;
    let done = false;

    const check = () => {
      raf = 0;
      if (done) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        done = true;
        setShown(true);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check); };

    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <motion.div
      ref={ref}
      data-reveal=""
      data-reveal-state={shown ? "shown" : "pending"}
      initial={{ opacity: 0, y }}
      animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: instant ? 0 : shown ? .6 : 0, delay: shown && !instant ? delay : 0, ease: [.22, 1, .36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Counter({to, suffix=""}:{to:number, suffix?:string}){
  const ref=useRef<HTMLSpanElement>(null);
  const inView=useInView(ref,{once:true, amount:0.4});
  const [v,setV]=useState(0);
  useEffect(()=>{ if(!inView) return; let raf=0; const start=performance.now(); const dur=1400;
    const tick=(t:number)=>{ const p=Math.min((t-start)/dur,1); setV(Math.round(to*(1-Math.pow(1-p,3)))); if(p<1) raf=requestAnimationFrame(tick); };
    raf=requestAnimationFrame(tick); return ()=>cancelAnimationFrame(raf);
  },[inView,to]);
  return <span ref={ref}>{v.toLocaleString()}{suffix}</span>;
}

export function Marquee({items}:{items:string[]}){
  const row=[...items,...items];
  return (
    <div className="relative overflow-hidden border-y border-slate-100 bg-slate-50/80 py-3.5">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-slate-50 to-transparent"/>
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-slate-50 to-transparent"/>
      <div className="marquee-track flex w-max gap-8 whitespace-nowrap text-[11px] font-bold uppercase tracking-[.2em] text-slate-500">
        {row.map((t,i)=>(
          <span key={i} className="flex items-center gap-8">{t}<span className="text-[#201060]/40">◆</span></span>
        ))}
      </div>
    </div>
  );
}

export function LiveBadge(){
  const [t,setT]=useState("");
  useEffect(()=>{
    const f=()=>setT(new Date().toLocaleTimeString("en-NG",{timeZone:"Africa/Lagos",hour:"2-digit",minute:"2-digit",second:"2-digit"}));
    f(); const i=setInterval(f,1000); return ()=>clearInterval(i);
  },[]);
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold text-slate-600">
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500"/>
      Lagos {t}
    </span>
  );
}
