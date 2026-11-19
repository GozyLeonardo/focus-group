import Link from "next/link";
import { site } from "@/data/site";

export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro?: string; children?: React.ReactNode }){
  return (
    <section className="border-b border-slate-100 bg-[#071033] py-14 text-white sm:py-18">
      <div className="container-x">
        <p className="eyebrow !text-[#8fa0ff]">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-[clamp(1.9rem,3.8vw,3rem)] font-bold leading-tight">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/70">{intro}</p>}
        {children}
      </div>
    </section>
  );
}

export function OfficeCards(){
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
      {site.offices.map(o=>(
        <div key={o.name} className="rounded-2xl border border-slate-200 bg-white p-6">
          <p className="text-[10px] font-bold uppercase tracking-[.14em] text-[#010ed0]">{o.name}</p>
          {o.lines.map(l=><p key={l} className="mt-1.5 break-words text-[13.5px] leading-relaxed text-slate-600">{l}</p>)}
          {"phone" in o && o.phone ? <p className="mt-4 break-words text-[13px] font-semibold text-[#071033]">T: {o.phone}</p> : null}
          {"email" in o && o.email ? <p className="mt-1 break-words text-[13px] font-semibold text-[#071033]">E: {o.email}</p> : null}
        </div>
      ))}
    </div>
  );
}

export function PageCTA({ title, body, href="/contact", label="Talk to a specialist" }: { title:string; body:string; href?:string; label?:string }){
  return (
    <section className="container-x pb-20">
      <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#010ed0] px-7 py-10 text-white sm:px-10 lg:flex-row lg:items-center">
        <div>
          <h2 className="font-display text-2xl font-bold">{title}</h2>
          <p className="mt-2 max-w-xl text-[15px] text-white/80">{body}</p>
        </div>
        <Link href={href} className="btn bg-white text-[#010ed0] hover:bg-slate-100">{label}</Link>
      </div>
    </section>
  );
}
