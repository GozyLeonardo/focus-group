"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { site } from "@/data/site";
import { Reveal, Counter, Marquee, LiveBadge } from "./Motion";

const heroImg = "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1600&auto=format&fit=crop";

export function Hero(){
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-white to-white"/>
      <div className="container-x relative grid gap-12 py-16 lg:grid-cols-2 lg:items-center lg:py-24">
        <div>
          <motion.div initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{duration:.6}} className="flex flex-wrap items-center gap-3"><span className="rounded-full bg-[#010ed0]/10 px-3 py-1 text-xs font-bold text-[#010ed0]">ISO 9001:2015 Certified</span><LiveBadge/></motion.div>
          <motion.h1 initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{delay:.12,duration:.75}} className="mt-6 text-[42px] leading-[1.05] font-bold md:text-6xl">Simplifying IT<br/>for a <span className="text-[#010ed0]">complex world.</span></motion.h1>
          <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.3}} className="mt-6 max-w-xl text-[17px] leading-relaxed text-slate-600">{site.description}</motion.p>
          <motion.div initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{delay:.45}} className="mt-8 flex flex-wrap gap-3"><Link href="/contact" className="btn btn-primary">Schedule Consultation <span>→</span></Link><Link href="/solutions" className="btn btn-outline">Explore Solutions</Link></motion.div>
          <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.6}} className="mt-10 grid grid-cols-2 gap-6 border-t pt-8 sm:grid-cols-4">{site.stats.map((s,i)=>(<div key={s.label}><p className="font-display text-3xl font-bold text-[#071033]"><Counter to={500+i*80} suffix="+"/></p><p className="mt-1 text-xs font-semibold tracking-wide uppercase text-slate-500">{s.label}</p></div>))}</motion.div>
        </div>
        <motion.div initial={{opacity:0,scale:.96}} animate={{opacity:1,scale:1}} transition={{delay:.25,duration:.8}} className="relative">
          <div className="overflow-hidden rounded-3xl shadow-[0_30px_80px_rgba(7,16,51,.18)]"><Image src={heroImg} alt="Focus Group ICT team" width={1200} height={900} className="aspect-[4/3] w-full object-cover"/></div>
          <div className="absolute -bottom-5 left-5 right-5 sm:left-8 sm:right-auto rounded-2xl border bg-white p-5 shadow-xl sm:min-w-[320px]"><p className="text-xs font-bold tracking-[.15em] uppercase text-[#010ed0]">QMS Policy</p><p className="mt-2 text-sm leading-relaxed text-slate-600">{site.qms}</p></div>
          <div className="absolute -top-4 -right-2 hidden rounded-2xl bg-[#071033] px-4 py-3 text-white shadow-xl sm:block"><p className="text-xs text-white/60">Award</p><p className="text-sm font-bold">ICT Provider of the Year 2024</p></div>
        </motion.div>
      </div>
      <Marquee items={["InfraFocus","SoftFocus","SmartFocus","ConnectFocus","SoftSolutions","Managed Services","Cybersecurity","Automation"]}/>
    </section>
  );
}

export function Why(){
  return <section className="bg-slate-50 py-20"><div className="container-x"><Reveal><p className="eyebrow">Who we are</p><div className="mt-3 flex flex-wrap items-end justify-between gap-4"><h2 className="max-w-xl text-4xl font-bold leading-tight">Why organizations choose Focus Group</h2><p className="max-w-md text-slate-600">A conglomerate of five specialist ICT businesses, unified under one quality system — so you get depth, not just breadth.</p></div></Reveal>
  <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{site.why.map((w,i)=>(<Reveal key={w.title} delay={i*.09}><article className="card h-full p-6"><p className="font-display text-sm font-bold text-[#010ed0]">0{i+1}</p><h3 className="mt-3 text-lg font-bold">{w.title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">{w.desc}</p></article></Reveal>))}</div></div></section>;
}

export function Businesses(){
  return <section className="py-20"><div className="container-x"><Reveal><p className="eyebrow">What we do</p><h2 className="mt-3 text-4xl font-bold">Our Businesses</h2><p className="mt-3 max-w-2xl text-slate-600">Five businesses covering infrastructure, connectivity, software and services — each a specialist, together an end-to-end partner.</p></Reveal>
  <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{site.businesses.map((b,i)=>(<Reveal key={b.slug} delay={i*.07}><Link href={`/businesses/${b.slug}`} className="card group flex h-full flex-col p-7"><p className="text-xs font-bold tracking-[.15em] uppercase text-slate-400">{b.theme}</p><h3 className="mt-3 font-display text-2xl font-bold group-hover:text-[#010ed0] transition">{b.name}</h3><p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{b.desc}</p><p className="mt-6 text-sm font-bold text-[#010ed0]">Learn more →</p></Link></Reveal>))}
  <Reveal delay={.35}><div className="flex h-full flex-col justify-between rounded-2xl bg-[#071033] p-7 text-white"><div><h3 className="font-display text-2xl font-bold">Five businesses. One focus.</h3><p className="mt-3 text-sm leading-relaxed text-white/70">Infrastructure, connectivity, software and services — under one ISO 9001:2015 quality system.</p></div><Link href="/contact" className="btn mt-6 justify-center bg-white text-[#071033] hover:bg-slate-100">Talk to our team</Link></div></Reveal></div></div></section>;
}

export function Services(){
  return <section className="bg-[#071033] py-20 text-white"><div className="container-x"><Reveal><p className="eyebrow !text-[#8fa0ff]">Services</p><h2 className="mt-3 text-4xl font-bold">Services we render</h2></Reveal>
  <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{site.services.map((s,i)=>(<Reveal key={s.slug} delay={i*.06}><Link href={`/services/${s.slug}`} className="group block rounded-2xl border border-white/10 bg-white/[.04] p-6 transition hover:bg-white/[.08]"><p className="text-xs font-bold text-white/40">0{i+1}</p><h3 className="mt-2 text-lg font-bold">{s.name}</h3><p className="mt-2 text-sm text-white/65">{s.desc}</p><p className="mt-4 text-sm font-bold text-[#8fa0ff]">Explore →</p></Link></Reveal>))}</div>
  <Reveal delay={.2}><div className="mt-10 grid gap-5 lg:grid-cols-2"><div className="rounded-2xl bg-[#010ed0] p-8"><p className="text-xs font-bold tracking-[.15em] uppercase text-white/60">Recognition</p><h3 className="mt-3 font-display text-2xl font-bold">Organizations recognized our work.</h3><p className="mt-2 text-white/85">{site.award}</p><Link href="/clients" className="btn mt-6 bg-white !py-2.5 text-sm text-[#071033]">View Clients & Partners</Link></div>
  <div className="rounded-2xl border border-white/10 bg-white/[.04] p-8"><p className="text-xs font-bold tracking-[.15em] uppercase text-white/50">Careers</p><h3 className="mt-3 font-display text-2xl font-bold">Grow your future with Focus Group</h3><p className="mt-2 text-white/65">Join ICT teams in Lagos, Abuja and Rivers.</p><Link href="/careers" className="btn btn-primary mt-6 !py-2.5 text-sm">View open positions</Link></div></div></Reveal></div></section>;
}

export function Process(){
  const steps=[["Discover","We assess your current IT, risks and goals."],["Design","We architect a scalable, secure solution."],["Deploy","We implement with minimal disruption."],["Support","We manage, monitor and improve continuously."]];
  return <section className="py-20"><div className="container-x"><Reveal><p className="eyebrow">How we work</p><h2 className="mt-3 text-4xl font-bold">A proven delivery process</h2></Reveal><div className="mt-10 grid gap-5 md:grid-cols-4">{steps.map((s,i)=>(<Reveal key={s[0]} delay={i*.1}><div className="card p-6"><p className="font-display text-4xl font-bold text-slate-200">0{i+1}</p><h3 className="mt-3 font-bold">{s[0]}</h3><p className="mt-2 text-sm text-slate-600">{s[1]}</p></div></Reveal>))}</div></div></section>;
}

export function Testimonial(){
  return <section className="bg-slate-50 py-20"><div className="container-x grid gap-10 lg:grid-cols-3"><Reveal><div className="rounded-2xl border bg-white p-8"><p className="text-4xl text-[#010ed0]">“</p><p className="mt-2 text-lg leading-relaxed text-slate-700">Focus Group has made several landmark strides as a conglomerated business — delivering quality ICT products and services in accordance with ISO 9001:2015.</p><p className="mt-6 font-bold">{site.ceo.name}</p><p className="text-sm text-slate-500">{site.ceo.title}</p></div></Reveal><div className="lg:col-span-2 grid gap-5 sm:grid-cols-2">{site.offices.map(o=>(<Reveal key={o.name} delay={.1}><div className="card h-full p-6"><p className="text-xs font-bold tracking-[.15em] uppercase text-[#010ed0]">{o.name}</p>{o.lines.map(l=><p key={l} className="mt-1 text-sm text-slate-600">{l}</p>)}</div></Reveal>))}<Reveal delay={.15}><div className="card flex h-full flex-col justify-center bg-[#071033] !border-[#071033] p-6 text-white"><p className="font-display text-xl font-bold">Partnering for the future</p><p className="mt-2 text-sm text-white/65">We work with major technology suppliers to develop first-class solutions.</p></div></Reveal></div></div></section>;
}

export function Faq(){
  const [open,setOpen]=useState(0);
  return <section className="py-20"><div className="container-x max-w-4xl"><Reveal><p className="eyebrow text-center">FAQ</p><h2 className="mt-3 text-center text-4xl font-bold">Frequently Asked Questions</h2><p className="mt-3 text-center text-slate-600">Quick answers about our products and services.</p></Reveal><div className="mt-10 space-y-3">{site.faqs.map((f,i)=>(<Reveal key={f.q} delay={i*.05}><div className="card overflow-hidden !rounded-xl"><button onClick={()=>setOpen(open===i?-1:i)} className="flex w-full items-center justify-between p-5 text-left font-semibold">{f.q}<span className="ml-4 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[#010ed0]">{open===i?"−":"+"}</span></button><AnimatePresence initial={false}>{open===i&&<motion.div initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} transition={{duration:.3}}><p className="px-5 pb-5 text-sm leading-relaxed text-slate-600">{f.a}</p></motion.div>}</AnimatePresence></div></Reveal>))}</div></div></section>;
}

export function CTA(){
  return <section className="container-x pb-20"><Reveal><div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#010ed0] p-8 text-white md:p-12 lg:flex-row lg:items-center"><div><h2 className="font-display text-3xl font-bold md:text-4xl">Ready to simplify your IT?</h2><p className="mt-2 text-white/80">Talk to a Focus Group specialist today — response within one business day.</p></div><div className="flex flex-wrap gap-3"><Link href="/contact" className="btn bg-white text-[#010ed0] hover:bg-slate-100">Schedule Consultation</Link><a href="tel:+2349034922433" className="btn border border-white/40 text-white hover:bg-white/10">Call {site.phoneDisplay}</a></div></div></Reveal></section>;
}

export function ContactForm(){
  const [sent,setSent]=useState(false);
  if(sent) return <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center"><p className="text-3xl font-bold text-emerald-700">✓ Enquiry received</p><p className="mt-2 text-sm text-slate-600">Focus Group will contact you shortly.</p></div>;
  return <form className="grid gap-4 rounded-2xl border bg-white p-6 shadow-sm" onSubmit={e=>{e.preventDefault(); setSent(true);}}><label className="text-sm font-semibold">Name<input required className="mt-1 w-full rounded-xl border p-3 outline-none focus:border-[#010ed0]" placeholder="Your name"/></label><label className="text-sm font-semibold">Email<input required type="email" className="mt-1 w-full rounded-xl border p-3 outline-none focus:border-[#010ed0]" placeholder="you@company.com"/></label><label className="text-sm font-semibold">Company<input className="mt-1 w-full rounded-xl border p-3 outline-none focus:border-[#010ed0]" placeholder="Company (optional)"/></label><label className="text-sm font-semibold">Message<textarea required className="mt-1 w-full rounded-xl border p-3 outline-none focus:border-[#010ed0]" rows={4} placeholder="Tell us about your ICT challenge"/></label><button className="btn btn-primary justify-center">Send enquiry</button></form>;
}
