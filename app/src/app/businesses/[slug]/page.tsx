export const dynamic = "force-dynamic";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { site } from "@/data/site";
import { PageHero, PageCTA } from "@/components/PageParts";

export const metadata = { title: "Our Businesses | Focus Group" };

export default async function Biz({ params }: { params: Promise<{ slug: string }> }){
  const { slug } = await params;
  const b = site.businesses.find(x => x.slug === slug);
  if (!b) notFound();

  const others = site.businesses.filter(x => x.slug !== slug);

  return (
    <main>
      <section className="border-b border-slate-100 bg-[#071033] py-14 text-white sm:py-18">
        <div className="container-x">
          <Link href="/businesses" className="text-[12px] font-semibold text-white/50 hover:text-white">← All businesses</Link>
          <div className="mt-6 flex flex-wrap items-center gap-6">
            <div className="flex h-20 items-center rounded-xl bg-white px-5">
              <Image src={b.logo} alt={b.name} width={240} height={60} className="max-h-11 w-auto object-contain"/>
            </div>
            <div>
              <p className="eyebrow !text-[#8fa0ff]">{b.theme}</p>
              <h1 className="mt-2 text-[clamp(1.8rem,3.6vw,2.75rem)] font-bold leading-tight">{b.name}</h1>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1.15fr_.85fr] lg:gap-16">
          <div>
            <h2 className="text-[1.35rem] font-bold">What this business does</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-600">{b.desc}</p>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
              {b.name} operates as part of Focus Group under one ISO 9001:2015 quality management system, with delivery teams in Lagos, Abuja and Rivers State.
            </p>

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
                    <Link href={`/businesses/${o.slug}`} className="text-[14px] font-semibold text-[#071033] hover:text-[#010ed0]">{o.name}</Link>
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
