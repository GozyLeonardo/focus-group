"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { site } from "@/data/site";
import { Reveal, Marquee, LiveBadge } from "./Motion";

export function Hero(){
  return (
    <section className="relative overflow-hidden border-b border-slate-100 bg-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60rem_40rem_at_80%_-10%,#eef1ff_0%,transparent_60%)]" />
      <div className="container-x relative grid items-center gap-14 py-16 lg:grid-cols-[1.05fr_.95fr] lg:py-24">
        <div>
          <motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.5}} className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-[#d9e0ff] bg-[#f4f6ff] px-3 py-1 text-[11px] font-bold tracking-wide text-[#010ed0]">ISO 9001:2015 CERTIFIED</span>
            <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-bold tracking-wide text-slate-600">RC 1511690</span>
            <LiveBadge/>
          </motion.div>

          <motion.h1 initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{delay:.08,duration:.7}} className="mt-6 text-[clamp(2.5rem,5vw,3.9rem)] font-bold leading-[1.04]">
            Simplifying IT<br/>for a <span className="text-[#010ed0]">complex world.</span>
          </motion.h1>

          <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.22}} className="mt-6 max-w-xl text-[17px] leading-relaxed text-slate-600">
            {site.description}
          </motion.p>

          <motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.34}} className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-primary">Schedule a consultation</Link>
            <Link href="/businesses" className="btn btn-outline">Explore our businesses</Link>
          </motion.div>

          <motion.dl initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.5}} className="mt-12 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-slate-200 pt-8 sm:grid-cols-4">
            {site.proof.map(p=>(
              <div key={p.label}>
                <dt className={`font-display font-bold leading-none text-[#071033] ${p.value.length > 6 ? "text-[1.05rem]" : "text-[1.6rem]"}`}>{p.value}</dt>
                <dd className="mt-2 text-[11px] font-semibold uppercase tracking-[.1em] text-slate-500">{p.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div initial={{opacity:0,scale:.97}} animate={{opacity:1,scale:1}} transition={{delay:.18,duration:.75}} className="relative">
          <div className="rounded-3xl border border-[#2233ff] bg-gradient-to-br from-[#010ed0] via-[#0a17e6] to-[#2233ff] p-6 shadow-[0_30px_70px_-30px_rgba(1,14,208,.55)] sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[.18em] text-white/75">The group</p>
                <h2 className="mt-2 font-display text-2xl font-bold text-white">Five businesses. One focus.</h2>
              </div>
              <span className="hidden shrink-0 rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white/90 sm:block">RC 1511690</span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {site.businesses.slice(0,4).map(b=>(
                <div key={b.slug} className="flex h-20 items-center justify-center rounded-xl bg-white px-3 shadow-lg ring-1 ring-white/40">
                  <Image src={b.logo} alt={b.name} width={220} height={56} className="max-h-12 w-auto object-contain saturate-150 contrast-125"/>
                </div>
              ))}
              <div className="col-span-2 flex h-20 items-center justify-between rounded-xl bg-white px-4 shadow-lg ring-1 ring-white/40">
                <Image src={site.businesses[4].logo} alt={site.businesses[4].name} width={220} height={56} className="max-h-12 w-auto object-contain saturate-150 contrast-125"/>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">+ Group services</span>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-white/25 bg-white/[.10] p-4">
              <p className="text-[10px] font-bold uppercase tracking-[.16em] text-white/75">QMS policy</p>
              <p className="mt-2 text-[13px] leading-relaxed text-white/80">{site.qms}</p>
            </div>

            <div className="mt-3 flex items-center gap-3 rounded-xl border border-white/25 bg-white/[.08] p-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-300/25 text-[13px] font-bold text-emerald-100">★</span>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[.16em] text-white/60">Award</p>
                <p className="text-[12.5px] font-semibold leading-snug text-white/95">ICT Provider of the Year 2024</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      <Marquee items={["InfraFocus","SoftFocus","SmartFocus","ConnectFocus","SoftSolutions","Managed Services","Cybersecurity","Automation"]}/>
    </section>
  );
}

export function Businesses(){
  return (
    <section className="py-20 sm:py-24">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">What we do</p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-5">
            <h2 className="max-w-2xl text-[clamp(1.9rem,3.4vw,2.75rem)] font-bold leading-tight">Our businesses</h2>
            <p className="max-w-md text-[15px] leading-relaxed text-slate-600">Five specialist companies covering infrastructure, connectivity, software and services — together an end-to-end ICT partner.</p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {site.businesses.map((b,i)=>(
            <Reveal key={b.slug} delay={i*.06}>
              <Link href={`/businesses/${b.slug}`} className="card group flex h-full flex-col overflow-hidden">
                <div className="flex h-28 items-center justify-center border-b border-slate-100 bg-white px-6">
                  <Image src={b.logo} alt={b.name} width={260} height={70} className="max-h-12 w-auto object-contain saturate-150 contrast-125"/>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[10px] font-bold uppercase tracking-[.14em] text-[#010ed0]">{b.theme}</p>
                  <h3 className="mt-2 font-display text-lg font-bold">{b.name}</h3>
                  <p className="mt-2 flex-1 text-[14px] leading-relaxed text-slate-600">{b.desc}</p>
                  <span className="mt-5 text-[13px] font-bold text-[#010ed0]">Learn more →</span>
                </div>
              </Link>
            </Reveal>
          ))}
          <Reveal delay={.3}>
            <Link href="/businesses" className="group flex h-full min-h-[240px] flex-col justify-between rounded-2xl border border-[#071033] bg-[#071033] p-6 text-white transition hover:bg-[#0b1740]">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[.14em] text-[#8fa0ff]">The group</p>
                <h3 className="mt-2 font-display text-lg font-bold">See all five businesses</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-white/65">One ISO 9001:2015 quality system across every company.</p>
              </div>
              <span className="mt-5 text-[13px] font-bold text-white">Explore the group →</span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Why(){
  return (
    <section className="border-y border-slate-100 bg-slate-50/60 py-20 sm:py-24">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Who we are</p>
          <h2 className="mt-3 max-w-2xl text-[clamp(1.9rem,3.4vw,2.75rem)] font-bold leading-tight">Why organisations choose Focus Group</h2>
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {site.why.map((w,i)=>(
            <Reveal key={w.title} delay={i*.07}>
              <article className="card h-full p-6">
                <p className="font-display text-xs font-bold text-[#010ed0]">0{i+1}</p>
                <h3 className="mt-3 font-display text-base font-bold">{w.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-slate-600">{w.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Services(){
  return (
    <section className="bg-[#071033] py-20 text-white sm:py-24">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow !text-[#8fa0ff]">Capabilities</p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-5">
            <h2 className="text-[clamp(1.9rem,3.4vw,2.75rem)] font-bold leading-tight">Services we render</h2>
            <Link href="/faq" className="text-[13px] font-bold text-[#8fa0ff] hover:text-white">Read the FAQs →</Link>
          </div>
        </Reveal>
        <div className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {site.services.map((s,i)=>(
            <Reveal key={s.slug} delay={i*.05}>
              <Link href={`/services/${s.slug}`} className="group flex h-full flex-col bg-[#071033] p-7 transition hover:bg-[#0b1740]">
                <p className="text-[10px] font-bold tracking-[.14em] text-white/35">0{i+1}</p>
                <h3 className="mt-3 font-display text-lg font-bold">{s.name}</h3>
                <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-white/60">{s.desc}</p>
                <span className="mt-5 text-[13px] font-bold text-[#8fa0ff] group-hover:text-white">Explore →</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Leadership(){
  return (
    <section className="py-20 sm:py-24">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-slate-100">
            <Image src={site.ceo.photo} alt={site.ceo.name} width={820} height={1024} className="aspect-[4/5] w-full object-cover object-top"/>
          </div>
        </Reveal>
        <Reveal delay={.12}>
          <p className="eyebrow">Leadership</p>
          <blockquote className="mt-4 font-display text-[clamp(1.35rem,2.3vw,1.85rem)] font-semibold leading-snug text-[#071033]">
            “Over the past years of our conglomerated business, Focus Group has made several landmarks.”
          </blockquote>
          <div className="mt-6">
            <p className="font-display text-base font-bold">{site.ceo.name}</p>
            <p className="text-sm text-slate-500">{site.ceo.title}</p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
              <p className="text-[10px] font-bold uppercase tracking-[.14em] text-emerald-700">Recognition</p>
              <p className="mt-1.5 text-[13.5px] font-semibold leading-snug text-emerald-900">{site.award}</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-[10px] font-bold uppercase tracking-[.14em] text-slate-400">Quality</p>
              <p className="mt-1.5 text-[13.5px] font-semibold leading-snug text-[#071033]">ISO 9001:2015 certified quality management system</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Process(){
  const steps=[
    ["Discover","We assess your current infrastructure, risks and business goals."],
    ["Design","We architect a scalable, secure solution around your constraints."],
    ["Deploy","We implement with minimal disruption to your operations."],
    ["Support","We monitor, manage and improve continuously."],
  ];
  return (
    <section className="border-y border-slate-100 bg-slate-50/60 py-20 sm:py-24">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">How we work</p>
          <h2 className="mt-3 text-[clamp(1.9rem,3.4vw,2.75rem)] font-bold leading-tight">A proven delivery process</h2>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s,i)=>(
            <Reveal key={s[0]} delay={i*.07}>
              <div className="card h-full p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#010ed0] text-xs font-bold text-white">{i+1}</span>
                  <h3 className="font-display text-base font-bold">{s[0]}</h3>
                </div>
                <p className="mt-3 text-[13.5px] leading-relaxed text-slate-600">{s[1]}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Coverage(){
  return (
    <section className="py-20 sm:py-24">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Where we are</p>
          <h2 className="mt-3 text-[clamp(1.9rem,3.4vw,2.75rem)] font-bold leading-tight">Three offices. National coverage.</h2>
        </Reveal>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {site.offices.map((o,i)=>(
            <Reveal key={o.name} delay={i*.07}>
              <div className="card h-full p-6">
                <p className="text-[10px] font-bold uppercase tracking-[.14em] text-[#010ed0]">{o.name}</p>
                {o.lines.map(l=><p key={l} className="mt-1.5 text-[13.5px] leading-relaxed text-slate-600">{l}</p>)}
                {"phone" in o && o.phone ? <p className="mt-4 text-[13px] font-semibold text-[#071033]">T: {o.phone}</p> : null}
                {"email" in o && o.email ? <p className="mt-4 text-[13px] font-semibold text-[#071033]">E: {o.email}</p> : null}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq(){
  const [open,setOpen]=useState(0);
  return (
    <section className="border-t border-slate-100 py-20 sm:py-24">
      <div className="container-x max-w-3xl">
        <Reveal>
          <p className="eyebrow text-center">FAQ</p>
          <h2 className="mt-3 text-center text-[clamp(1.9rem,3.4vw,2.75rem)] font-bold leading-tight">Frequently asked questions</h2>
          <p className="mt-3 text-center text-[15px] text-slate-600">Quick answers about our products and services.</p>
        </Reveal>
        <div className="mt-10 space-y-3">
          {site.faqs.map((f,i)=>(
            <Reveal key={f.q} delay={i*.04}>
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                <button onClick={()=>setOpen(open===i?-1:i)} aria-expanded={open===i} className="flex w-full items-center justify-between gap-4 p-5 text-left text-[15px] font-semibold">
                  {f.q}
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[#010ed0]">{open===i?"−":"+"}</span>
                </button>
                <AnimatePresence initial={false}>
                  {open===i && (
                    <motion.div initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} transition={{duration:.28}}>
                      <p className="px-5 pb-5 text-[14px] leading-relaxed text-slate-600">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CTA(){
  return (
    <section className="container-x pb-20">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-[#010ed0] px-7 py-10 text-white sm:px-10 sm:py-12">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10"/>
          <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-display text-[clamp(1.6rem,2.8vw,2.25rem)] font-bold leading-tight">Ready to simplify your IT?</h2>
              <p className="mt-2 max-w-xl text-[15px] text-white/80">Talk to a Focus Group specialist. We respond within one business day.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="btn bg-white text-[#010ed0] hover:bg-slate-100">Schedule a consultation</Link>
              <a href={site.phoneHref} className="btn border border-white/40 text-white hover:bg-white/10">{site.phoneDisplay}</a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function ContactForm(){
  const [status, setStatus] = useState<"idle"|"sending"|"sent"|"manual"|"error">("idle");
  const [error, setError] = useState("");
  const [mailto, setMailto] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>){
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setError("");

    const form = new FormData(e.currentTarget);
    const payload = {
      name: String(form.get("name") ?? ""),
      email: String(form.get("email") ?? ""),
      company: String(form.get("company") ?? ""),
      message: String(form.get("message") ?? ""),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      if (data.delivered) {
        setStatus("sent");
      } else {
        setMailto(data.mailto || "");
        setStatus("manual");
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "sent") return (
    <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
      <p className="font-display text-lg font-bold text-emerald-800">Enquiry received</p>
      <p className="mt-2 text-sm text-emerald-700">A Focus Group specialist will contact you within one business day.</p>
    </div>
  );

  if (status === "manual") return (
    <div className="rounded-2xl border border-amber-200 bg-amber-50 p-8 text-center">
      <p className="font-display text-lg font-bold text-amber-900">One more step</p>
      <p className="mt-2 text-sm text-amber-800">Your enquiry is ready. Send it from your email app and our team will respond within one business day.</p>
      <a href={mailto} className="btn btn-primary mt-5">Open email and send</a>
      <button type="button" onClick={()=>setStatus("idle")} className="mt-3 block w-full text-[13px] font-semibold text-amber-900 underline">Back to form</button>
    </div>
  );

  return (
    <form className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm" onSubmit={handleSubmit} noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-[13px] font-semibold">Name<input name="name" required autoComplete="name" className="mt-1.5 w-full rounded-lg border border-slate-300 p-3 text-sm outline-none transition focus:border-[#010ed0]" placeholder="Your name"/></label>
        <label className="text-[13px] font-semibold">Email<input name="email" required type="email" autoComplete="email" className="mt-1.5 w-full rounded-lg border border-slate-300 p-3 text-sm outline-none transition focus:border-[#010ed0]" placeholder="you@company.com"/></label>
      </div>
      <label className="text-[13px] font-semibold">Company<input name="company" autoComplete="organization" className="mt-1.5 w-full rounded-lg border border-slate-300 p-3 text-sm outline-none transition focus:border-[#010ed0]" placeholder="Company (optional)"/></label>
      <label className="text-[13px] font-semibold">Message<textarea name="message" required rows={4} className="mt-1.5 w-full rounded-lg border border-slate-300 p-3 text-sm outline-none transition focus:border-[#010ed0]" placeholder="Tell us about your ICT challenge"/></label>
      {status === "error" && <p className="rounded-lg bg-red-50 px-3 py-2 text-[13px] font-semibold text-red-700">{error}</p>}
      <button className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-60" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send enquiry"}
      </button>
      <p className="text-center text-[11.5px] text-slate-400">We reply within one business day. No spam, ever.</p>
    </form>
  );
}
