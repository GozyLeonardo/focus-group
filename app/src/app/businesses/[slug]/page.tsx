export const dynamic = "force-dynamic";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { site } from "@/data/site";
import { PageCTA } from "@/components/PageParts";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const b = site.businesses.find(x => x.slug === slug);
  return {
    title: b ? `${b.name} | Focus Group` : "Our Businesses | Focus Group",
    description: b?.desc,
  };
}

export default async function Biz({ params }: { params: Promise<{ slug: string }> }){
  const { slug } = await params;
  const b = site.businesses.find(x => x.slug === slug);
  if (!b) notFound();

  const others = site.businesses.filter(x => x.slug !== slug);
  const services = site.services.filter(s => (b.services as unknown as string[]).includes(s.slug));

  return (
    <main>
      <section className="relative overflow-hidden border-b border-[#0a17e6] bg-[#010ed0] py-14 text-white sm:py-18">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(40rem_22rem_at_90%_-10%,rgba(255,255,255,.25),transparent_60%)]" />
        <div className="container-x relative">
          <Link href="/businesses" className="text-[12px] font-semibold text-white/70 hover:text-white">← All businesses</Link>
          <div className="mt-6 flex flex-wrap items-center gap-6">
            <div className="logo-surface flex h-24 items-center rounded-2xl px-6 shadow-2xl ring-4 ring-white/25">
              <Image src={b.logo} alt={b.name} width={300} height={90} className="max-h-14 w-auto object-contain"/>
            </div>
            <div>
              <p className="eyebrow !text-white/80">{b.theme}</p>
              <h1 className="mt-2 text-[clamp(1.8rem,3.6vw,2.75rem)] font-bold leading-tight">{b.name}</h1>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1.15fr_.85fr] lg:gap-16">
          <div>
            <h2 className="text-[1.35rem] font-bold">Who we are</h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-slate-600">{b.lead}</p>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-600">{b.note}</p>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
              {b.name} operates as part of Focus Group under one ISO 9001:2015 quality management system, with delivery teams in Lagos, FCT and Rivers State.
            </p>

            <h2 className="mt-10 text-[1.35rem] font-bold">What we deliver</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {(b.capabilities as unknown as [string, string, string][]).map(([title, technical, plain])=>(
                <div key={title} className="rounded-xl border border-slate-200 bg-white p-5">
                  <p className="text-[14px] font-bold text-[#071033]">{title}</p>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-600">{technical}</p>
                  <p className="mt-2 border-t border-slate-100 pt-2 text-[12.5px] leading-relaxed text-[#3f9a24]">{plain}</p>
                </div>
              ))}
            </div>

            {(b.products as unknown as [string, string][]).length > 0 && (
              <>
                <h2 className="mt-10 text-[1.35rem] font-bold">Products in market</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {(b.products as unknown as [string, string][]).map(([name, text])=>(
                    <div key={name} className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                      <p className="text-[14px] font-bold text-[#071033]">{name}</p>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-600">{text}</p>
                    </div>
                  ))}
                </div>
              </>
            )}

            {(b.oems as unknown as string[]).length > 0 && (
              <>
                <h2 className="mt-10 text-[1.35rem] font-bold">Manufacturer relationships</h2>
                <p className="mt-3 text-[14px] leading-relaxed text-slate-600">
                  Hardware delivered and supported across the major brands, including:
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {(b.oems as unknown as string[]).map(o=>(
                    <li key={o} className="rounded-full border border-slate-200 px-3 py-1 text-[12.5px] font-semibold text-slate-600">{o}</li>
                  ))}
                </ul>
              </>
            )}

            <h2 className="mt-10 text-[1.35rem] font-bold">Who we serve</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {(b.sectors as unknown as string[]).map(s=>(
                <li key={s} className="rounded-full bg-[#f4f6ff] px-3 py-1 text-[12.5px] font-semibold text-[#010ed0]">{s}</li>
              ))}
            </ul>

            {services.length > 0 && (
              <>
                <h2 className="mt-10 text-[1.35rem] font-bold">Related services</h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {services.map(s=>(
                    <li key={s.slug}>
                      <Link href={`/services/${s.slug}`} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 transition hover:border-[#d02010]">
                        <span className="text-[14px] font-semibold text-[#071033]">{s.name}</span>
                        <span aria-hidden className="text-[#010ed0]">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}

            <h2 className="mt-10 text-[1.35rem] font-bold">How we engage</h2>
            <ol className="mt-4 space-y-3">
              {["Discovery call to understand your environment and constraints.","Written scope with clear deliverables and success measures.","Delivery by the specialist team, with group-level quality assurance.","Ongoing support and review."].map((s,i)=>(
                <li key={s} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#010ed0] text-[11px] font-bold text-white">{i+1}</span>
                  <span className="text-[14px] leading-relaxed text-slate-600">{s}</span>
                </li>
              ))}
            </ol>
          </div>

          <aside>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <p className="text-[10px] font-bold uppercase tracking-[.14em] text-slate-500">Talk to {b.name}</p>
              <p className="mt-2 text-[14px] leading-relaxed text-slate-600">A specialist will scope your requirement and respond within one business day.</p>
              <Link href="/contact" className="btn btn-primary mt-5 w-full">Request a scoping call</Link>
              <a href={site.phoneHref} className="btn btn-outline mt-2 w-full">{site.phoneDisplay}</a>
            </div>

            <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-6">
              <p className="text-[10px] font-bold uppercase tracking-[.14em] text-slate-500">Other businesses</p>
              <ul className="mt-3 space-y-2.5">
                {others.map(o=>(
                  <li key={o.slug}>
                    <Link href={`/businesses/${o.slug}`} className="text-[14px] font-semibold text-[#071033] hover:text-[#d02010]">{o.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <PageCTA title="Not sure which business you need?" body="Describe the problem and we will route you to the right specialist inside the group."/>
    </main>
  );
}
