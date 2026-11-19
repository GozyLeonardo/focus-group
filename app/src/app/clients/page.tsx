export const dynamic = "force-dynamic";
import { site } from "@/data/site";
import { PageHero, PageCTA } from "@/components/PageParts";

export const metadata = {
  title: "Clients & Partners | Focus Group",
  description: "The technology partners behind Focus Group — and the recognition that comes from delivering ICT work that holds up.",
};

export default function Clients(){
  return (
    <main>
      <PageHero eyebrow="Clients & Partners" title="Recognised for work that holds up." intro="We partner with the major technology suppliers, so every recommendation is grounded in proven platforms — and every solution is supported end to end."/>

      <section className="py-16 sm:py-20">
        <div className="container-x">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-7">
            <p className="text-[10px] font-bold uppercase tracking-[.14em] text-emerald-700">Award</p>
            <p className="mt-2 font-display text-xl font-bold leading-snug text-emerald-900">{site.award}</p>
          </div>

          <h2 className="mt-12 text-[1.35rem] font-bold">Partnering for the future</h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-600">
            We work with all the major technology suppliers, which means we can recommend what fits your environment rather than what we happen to resell. One partner, one accountable delivery team, no finger-pointing between vendors.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {["Infrastructure","Cybersecurity","Cloud & connectivity","Software"].map(c=>(
              <div key={c} className="rounded-xl border border-slate-200 bg-white p-5 text-center transition hover:border-[#010ed0] hover:shadow-sm">
                <p className="text-[13px] font-semibold text-slate-700">{c}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PageCTA title="Become a partner" body="If you supply technology that complements our portfolio, we would like to hear from you."/>
    </main>
  );
}
