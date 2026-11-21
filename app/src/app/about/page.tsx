export const dynamic = "force-dynamic";
import Image from "next/image";
import { site } from "@/data/site";
import { PageHero, PageCTA } from "@/components/PageParts";

export const metadata = {
  title: "About Us | Focus Group",
  description: "Five specialist ICT companies under one ISO 9001:2015 quality system, with offices in Lagos, Abuja and Rivers State.",
};

export default function About(){
  return (
    <main>
      <PageHero eyebrow="Who we are" title="Simplifying IT for a complex world." intro={site.description}/>

      <section className="py-16 sm:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-16">
          <div>
            <h2 className="text-[clamp(1.5rem,2.6vw,2rem)] font-bold leading-tight">A conglomerate built for end-to-end delivery</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
              Focus Group brings together five specialist ICT companies — infrastructure, software, security, connectivity and mobile — so clients work with one accountable partner instead of coordinating several vendors.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
              Every business in the group operates under the same ISO 9001:2015 quality management system, with offices in Lagos, Abuja and Rivers State.
            </p>

            <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#010ed0]">QMS policy</p>
              <p className="mt-2 text-[14px] leading-relaxed text-slate-700">{site.qms}</p>
            </div>

            <dl className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3">
              {site.proof.map(p=>(
                <div key={p.label}>
                  <dt className={`font-display font-bold text-[#071033] ${p.value.length > 6 ? "text-[1rem]" : "text-[1.5rem]"}`}>
                    {p.value.startsWith("₦")
                      ? <><span className="mr-[2px]">{p.value[0]}</span>{p.value.slice(1)}</>
                      : p.value}
                  </dt>
                  <dd className="mt-1 text-[10.5px] font-semibold uppercase tracking-[.1em] text-slate-500">{p.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <div className="overflow-hidden rounded-3xl bg-slate-100">
              <Image src={site.ceo.photo} alt={site.ceo.name} width={820} height={1024} className="aspect-[4/5] w-full object-cover object-top"/>
            </div>
            <div className="mt-5">
              <p className="font-display text-base font-bold">{site.ceo.name}</p>
              <p className="text-sm text-slate-500">{site.ceo.title}</p>
            </div>
            <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
              <p className="text-[10px] font-bold uppercase tracking-[.14em] text-emerald-700">Recognition</p>
              <p className="mt-1.5 text-[13.5px] font-semibold leading-snug text-emerald-900">{site.award}</p>
            </div>
          </div>
        </div>
      </section>

      <PageCTA title="Work with the group" body="Tell us the problem. We will assemble the right specialists from across Focus Group."/>
    </main>
  );
}
