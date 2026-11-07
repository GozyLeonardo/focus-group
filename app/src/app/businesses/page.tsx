export const dynamic = "force-dynamic";
import Link from "next/link";
import Image from "next/image";
import { site } from "@/data/site";
import { Reveal } from "@/components/Motion";

export const metadata = { title: "Our Businesses | Focus Group" };

export default function BusinessesPage(){
  return (
    <main>
      <section className="relative overflow-hidden border-b border-[#0a17e6] bg-[#010ed0] py-16 text-white sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(45rem_25rem_at_85%_-20%,rgba(255,255,255,.22),transparent_65%)]" />
        <div className="container-x relative">
          <p className="eyebrow !text-white/80">The group</p>
          <h1 className="mt-3 max-w-3xl text-[clamp(2rem,4vw,3.25rem)] font-bold leading-tight">Five specialist businesses. One end-to-end partner.</h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/85">
            Focus Group is a conglomerate of ICT companies, each focused on a discipline — infrastructure, software, security, connectivity and mobile — unified under one ISO 9001:2015 quality system.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-x grid gap-5 md:grid-cols-2">
          {site.businesses.map((b,i)=>(
            <Reveal key={b.slug} delay={i*.06}>
              <Link href={`/businesses/${b.slug}`} className="card group flex h-full flex-col overflow-hidden">
                <div className="flex h-32 items-center justify-center border-b border-slate-100 bg-white px-6">
                  <Image src={b.logo} alt={b.name} width={280} height={80} className="max-h-14 w-auto object-contain saturate-150 contrast-125"/>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <p className="text-[10px] font-bold uppercase tracking-[.14em] text-[#010ed0]">{b.theme}</p>
                  <h2 className="mt-2 font-display text-xl font-bold">{b.name}</h2>
                  <p className="mt-2 flex-1 text-[14px] leading-relaxed text-slate-600">{b.desc}</p>
                  <span className="mt-5 text-[13px] font-bold text-[#010ed0]">Learn more →</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-x pb-20">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#010ed0] px-7 py-10 text-white sm:px-10 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-display text-2xl font-bold">Not sure which business you need?</h2>
              <p className="mt-2 text-[15px] text-white/80">Tell us the problem — we will route you to the right specialist.</p>
            </div>
            <Link href="/contact" className="btn bg-white text-[#010ed0] hover:bg-slate-100">Talk to us</Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
