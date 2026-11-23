export const dynamic = "force-dynamic";
import Link from "next/link";
import { site } from "@/data/site";
import { Reveal } from "@/components/Motion";

export const metadata = {
  title: "Our Services | Focus Group",
  description: "Managed services, cybersecurity, infrastructure, automation, software and bespoke ICT solutions — delivered to ISO 9001:2015 standards across Nigeria.",
};

export default function ServicesPage(){
  return (
    <main>
      <section className="border-b border-slate-100 bg-[#071033] py-16 text-white sm:py-20">
        <div className="container-x">
          <p className="eyebrow !text-[#8fa0ff]">Capabilities</p>
          <h1 className="mt-3 max-w-3xl text-[clamp(2rem,4vw,3.25rem)] font-bold leading-tight">What we deliver</h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/70">
            Seven disciplines, one delivery standard under MISSAB+. Every service is run by the specialist business that knows it best — and backed by the group&apos;s ISO 9001:2015 quality system.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-x grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {site.services.map((s,i)=>(
            <Reveal key={s.slug} delay={i*.05}>
              <Link href={`/services/${s.slug}`} className="card group flex h-full flex-col p-7">
                <p className="text-[10px] font-bold tracking-[.14em] text-slate-400">0{i+1}</p>
                <h2 className="mt-3 font-display text-xl font-bold group-hover:text-[#d02010]">{s.name}</h2>
                <p className="mt-2 flex-1 text-[14px] leading-relaxed text-slate-600">{s.desc}</p>
                <span className="mt-5 text-[13px] font-bold text-[#010ed0]">Explore →</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-x pb-20">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-slate-200 bg-slate-50 px-7 py-10 sm:px-10 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-display text-2xl font-bold">Need something bespoke?</h2>
              <p className="mt-2 text-[15px] text-slate-600">Our team scopes custom ICT solutions for healthcare, finance, manufacturing and public sector clients.</p>
            </div>
            <Link href="/contact" className="btn btn-primary">Request a scoping call</Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
