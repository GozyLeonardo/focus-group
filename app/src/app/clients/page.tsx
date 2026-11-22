export const dynamic = "force-dynamic";
import Image from "next/image";
import { site } from "@/data/site";
import { PageHero, PageCTA } from "@/components/PageParts";

export const metadata = {
  title: "Clients & Partners | Focus Group",
  description: "The technology manufacturers behind Focus Group, and the organisations the group serves across pensions, banking, regulation, education, energy and media.",
};

export default function Clients(){
  return (
    <main>
      <PageHero
        eyebrow="Clients & Partners"
        title="Trusted by the brands. Chosen by the leaders."
        intro="Certified partnerships with global technology manufacturers, and a client list built across the sectors that carry the Nigerian economy."
      />

      <section className="py-16 sm:py-20">
        <div className="container-x">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-7">
            <p className="text-[10px] font-bold uppercase tracking-[.14em] text-emerald-700">Award</p>
            <p className="mt-2 font-display text-xl font-bold leading-snug text-emerald-900">{site.award}</p>
          </div>

          <h2 className="mt-12 text-[1.35rem] font-bold">Manufacturer partnerships</h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-600">
            Eleven certified technology partnerships. Hardware and platforms are recommended on fit, not on what happens to be in stock.
          </p>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {site.partnerLogos.map(p=>(
              <li key={p.src} className="flex flex-col items-center justify-between rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex h-16 w-full items-center justify-center">
                  <Image src={p.src} alt={p.name} width={240} height={90} className="max-h-14 w-auto object-contain"/>
                </div>
                {p.name === "Microsoft" && (
                  <p className="mt-3 text-[12px] font-semibold text-slate-500">{p.name}</p>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PageCTA title="Become a partner" body="If you supply technology that complements our portfolio, we would like to hear from you."/>
    </main>
  );
}
