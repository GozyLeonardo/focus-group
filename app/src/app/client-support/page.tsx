export const dynamic = "force-dynamic";
import { site } from "@/data/site";
import { PageHero } from "@/components/PageParts";
import { ContactForm } from "@/components/Sections";

export const metadata = {
  title: "Client Support | Focus Group",
  description: "Support, monitoring and incident response for existing Focus Group clients across Lagos, Abuja and Rivers State.",
};

export default function Support(){
  return (
    <main>
      <PageHero eyebrow="Client Support" title="We're here to help." intro="Our managed services team handles day-to-day support, monitoring and incident response."/>

      <section className="py-16 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
          <div>
            <h2 className="text-[1.35rem] font-bold">Fastest routes to help</h2>
            <div className="mt-5 space-y-3">
              <a href={site.phoneHref} className="block rounded-xl border border-slate-200 bg-white p-5 transition hover:border-[#010ed0]">
                <p className="text-[11px] font-bold uppercase tracking-[.14em] text-slate-400">Call support</p>
                <p className="mt-1 text-[16px] font-bold text-[#071033]">{site.phoneDisplay}</p>
              </a>
              <a href={`mailto:${site.email}`} className="block rounded-xl border border-slate-200 bg-white p-5 transition hover:border-[#010ed0]">
                <p className="text-[11px] font-bold uppercase tracking-[.14em] text-slate-400">Email support</p>
                <p className="mt-1 text-[16px] font-bold text-[#071033]">{site.email}</p>
              </a>
            </div>
            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-[11px] font-bold uppercase tracking-[.14em] text-slate-500">Service coverage</p>
              <p className="mt-2 text-[14px] leading-relaxed text-slate-600">Monitoring and managed support across Lagos, Abuja and Rivers State, delivered under our ISO 9001:2015 quality system.</p>
            </div>
          </div>

          <div>
            <h2 className="text-[1.35rem] font-bold">Describe the issue</h2>
            <div className="mt-5"><ContactForm/></div>
          </div>
        </div>
      </section>
    </main>
  );
}
