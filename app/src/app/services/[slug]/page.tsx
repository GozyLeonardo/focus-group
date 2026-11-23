export const dynamic = "force-dynamic";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/data/site";
import { PageCTA } from "@/components/PageParts";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = site.services.find(x => x.slug === slug);
  return {
    title: s ? `${s.name} | Focus Group` : "Our Solutions | Focus Group",
    description: s?.desc,
  };
}

export default async function Svc({ params }: { params: Promise<{ slug: string }> }){
  const { slug } = await params;
  const s = site.services.find(x => x.slug === slug);
  if (!s) notFound();

  const others = site.services.filter(x => x.slug !== slug);

  return (
    <main>
      <section className="border-b border-slate-100 bg-[#071033] py-14 text-white sm:py-18">
        <div className="container-x">
          <Link href="/services" className="text-[12px] font-semibold text-white/50 hover:text-white">← All services</Link>
          <p className="eyebrow mt-6 !text-[#8fa0ff]">Service</p>
          <h1 className="mt-2 max-w-3xl text-[clamp(1.8rem,3.6vw,2.75rem)] font-bold leading-tight">{s.name}</h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/70">{s.desc}</p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1.15fr_.85fr] lg:gap-16">
          <div>
            <h2 className="text-[1.35rem] font-bold">What&apos;s included</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
              {s.name} is delivered by {s.owner}, the Focus Group business that owns this discipline — under one ISO 9001:2015 quality system, with named engineers and clear service expectations.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {["Scoping and assessment","Documented design","Implementation plan","Ongoing support"].map(t=>(
                <div key={t} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
                  <span aria-hidden className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#50b030] text-[11px] font-bold text-white">✓</span>
                  <p className="text-[13.5px] font-semibold text-[#071033]">{t}</p>
                </div>
              ))}
            </div>
            <h2 className="mt-10 text-[1.35rem] font-bold">Who this is for</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
              Organisations that need a dependable partner rather than a one-off vendor — from mid-market businesses to public sector teams across Nigeria.
            </p>
          </div>

          <aside>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <p className="text-[10px] font-bold uppercase tracking-[.14em] text-slate-500">Request this service</p>
              <p className="mt-2 text-[14px] leading-relaxed text-slate-600">Tell us about your environment and we will come back with a scoped proposal.</p>
              <Link href="/contact" className="btn btn-primary mt-5 w-full">Request a proposal</Link>
              <a href={site.phoneHref} className="btn btn-outline mt-2 w-full">{site.phoneDisplay}</a>
            </div>

            <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-6">
              <p className="text-[10px] font-bold uppercase tracking-[.14em] text-slate-500">Other services</p>
              <ul className="mt-3 space-y-2.5">
                {others.map(o=>(
                  <li key={o.slug}>
                    <Link href={`/services/${o.slug}`} className="text-[14px] font-semibold text-[#071033] hover:text-[#d02010]">{o.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <PageCTA title="Need this scoped?" body="Book a consultation and we will map the service to your environment."/>
    </main>
  );
}
