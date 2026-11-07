"use client";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { site } from "@/data/site";
import { Reveal, Counter, Marquee, TiltCard, LiveBadge } from "./Motion";

export function Hero(){
  return (
    <section className="relative overflow-hidden bg-[#04061a] text-white">
      <div className="grid-bg absolute inset-0"/><div className="scanline"/>
      <motion.div animate={{x:[0,40,0], y:[0,-30,0]}} transition={{duration:12, repeat:Infinity, ease:"easeInOut"}} className="absolute -top-32 right-0 h-96 w-96 rounded-full bg-[#010ed0]/50 blur-3xl"/>
      <motion.div animate={{x:[0,-30,0], y:[0,20,0]}} transition={{duration:16, repeat:Infinity, ease:"easeInOut"}} className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-cyan-500/30 blur-3xl"/>
      <div className="relative mx-auto max-w-7xl px-5 py-20">
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.6}}><LiveBadge/></motion.div>
        <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.15}} className="chip !text-[#8fa0ff] mt-4">End-to-end ICT conglomerate — Nigeria</motion.p>
        <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:.25, duration:.8}} className="mt-4 max-w-3xl text-5xl font-bold leading-tight md:text-7xl">Simplifying IT<br/><span className="aurora bg-clip-text text-transparent">for a complex world.</span></motion.h1>
        <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.45}} className="mt-6 max-w-2xl text-white/75 text-lg">{site.description}</motion.p>
        <motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:.6}} className="mt-8 flex flex-wrap gap-4"><Link href="/contact" className="btn-primary animate-glow">Schedule Consultation →</Link><Link href="/businesses/infrafocus" className="btn-ghost">Explore Our Businesses</Link></motion.div>
        <Marquee items={["InfraFocus","SoftFocus","SmartFocus","ConnectFocus","SoftSolutions","Managed Services","Security","Automation"]}/>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{site.stats.map((s,i)=>(<Reveal key={s.label} delay={i*.12}><div className="glass rounded-2xl p-5"><p className="text-3xl font-bold"><Counter to={500+i*80} suffix="+"/></p><p className="text-sm text-white/70">{s.label}</p></div></Reveal>))}</div>
        <Reveal delay={.2}><div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-white/80"><span className="font-bold text-white">QMS POLICY:</span> {site.qms}</div></Reveal>
      </div>
    </section>
  );
}

export function Why(){
  return <section className="mx-auto max-w-7xl px-5 py-16"><Reveal><p className="chip">Who we are</p><h2 className="mt-2 text-4xl font-bold">Why choose us</h2></Reveal><div className="mt-8 grid gap-5 md:grid-cols-4">{site.why.map((w,i)=>(<Reveal key={w.title} delay={i*.1}><TiltCard><article className="card-hover h-full rounded-2xl border bg-white p-6"><h3 className="font-bold text-lg">{w.title}</h3><p className="mt-2 text-sm text-slate-600">{w.desc}</p></article></TiltCard></Reveal>))}</div></section>;
}

export function Businesses(){
  return <section className="bg-[#0a0d31] text-white py-16"><div className="mx-auto max-w-7xl px-5"><Reveal><p className="chip !text-[#8fa0ff]">What we do</p><h2 className="mt-2 text-4xl font-bold">Our Businesses</h2></Reveal><motion.div layout className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{site.businesses.map((b,i)=>(<Reveal key={b.slug} delay={i*.08}><Link href={`/businesses/${b.slug}`} className="card-hover glass block h-full rounded-2xl p-6"><p className="text-xs tracking-widest text-white/60">0{i+1}</p><h3 className="mt-2 text-2xl font-bold">{b.name}</h3><p className="mt-2 text-sm text-white/75">{b.desc}</p><p className="mt-4 text-sm font-semibold text-[#8fa0ff]">Learn more →</p></Link></Reveal>))}<Reveal delay={.4}><div className="aurora h-full rounded-2xl p-6"><h3 className="text-2xl font-bold">Five businesses. One focus.</h3><p className="mt-2 text-sm text-white/90">Infrastructure, connectivity, software and services — under one ISO 9001:2015 quality system.</p></div></Reveal></motion.div></div></section>;
}

export function Services(){
  return <section className="mx-auto max-w-7xl px-5 py-16"><Reveal><h2 className="text-4xl font-bold">Services We Render.</h2></Reveal><div className="mt-8 flex flex-wrap gap-3">{site.services.map((s,i)=>(<Reveal key={s.slug} delay={i*.06}><Link href={`/services/${s.slug}`} className="card-hover block rounded-full border bg-white px-5 py-3 font-semibold">{s.name}</Link></Reveal>))}</div>
  <div className="mt-8 grid gap-5 md:grid-cols-2"><Reveal><div className="h-full rounded-2xl bg-[#da251d] p-8 text-white"><h3 className="text-2xl font-bold">Organizations recognized our work.</h3><p className="mt-2 text-white/90">{site.award}</p><Link href="/clients" className="btn-ghost mt-5 !py-2 text-sm">View our Clients & Partners</Link></div></Reveal>
  <Reveal delay={.15}><div className="h-full rounded-2xl bg-black p-8 text-white"><h3 className="text-2xl font-bold">Create a great career and grow your future with Focus Group</h3><Link href="/careers" className="btn-primary mt-5 !py-2 text-sm">View open positions</Link></div></Reveal></div></section>;
}

export function Faq(){
  const [open,setOpen]=useState(0);
  return <section className="bg-[#04061a] text-white py-16"><div className="mx-auto max-w-4xl px-5"><Reveal><h2 className="text-4xl font-bold text-center">Frequently Asked Questions</h2><p className="mt-3 text-center text-white/70">Explore our FAQs in real time.</p></Reveal><div className="mt-8 space-y-3">{site.faqs.map((f,i)=>(<Reveal key={f.q} delay={i*.06}><div className="glass rounded-2xl overflow-hidden"><button onClick={()=>setOpen(open===i?-1:i)} className="flex w-full justify-between p-5 text-left font-semibold">{f.q}<span>{open===i?"−":"+"}</span></button><AnimatePresence initial={false}>{open===i&&<motion.div initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} transition={{duration:.35}}><p className="px-5 pb-5 text-sm text-white/75">{f.a}</p></motion.div>}</AnimatePresence></div></Reveal>))}</div><div className="mt-6 flex flex-wrap justify-center gap-3"><Link href="/faq" className="btn-primary !py-2 text-sm">Explore HRWorkplace FAQs</Link><Link href="/faq" className="btn-ghost !py-2 text-sm">Virtualization & Network FAQ</Link></div></div></section>;
}

export function ContactForm(){
  const [sent,setSent]=useState(false);
  if(sent) return <div className="rounded-2xl border bg-emerald-50 p-8 text-center"><p className="text-4xl">✓</p><p className="mt-2 font-bold">Enquiry received</p><p className="text-sm text-slate-600">Focus Group will contact you shortly.</p></div>;
  return <form className="grid gap-4 rounded-2xl border bg-white p-6 shadow-sm" onSubmit={e=>{e.preventDefault(); setSent(true);}}><label className="text-sm font-semibold">Name<input required className="mt-1 w-full rounded-xl border p-3" placeholder="Your name"/></label><label className="text-sm font-semibold">Email<input required type="email" className="mt-1 w-full rounded-xl border p-3" placeholder="you@company.com"/></label><label className="text-sm font-semibold">Message<textarea required className="mt-1 w-full rounded-xl border p-3" rows={4} placeholder="Tell us about your ICT challenge"/></label><button className="btn-primary justify-center">Send enquiry</button></form>;
}
