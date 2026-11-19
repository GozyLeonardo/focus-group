export const dynamic = "force-dynamic";
import Link from "next/link";
import { site } from "@/data/site";
import { PageHero, OfficeCards } from "@/components/PageParts";
import { ContactForm } from "@/components/Sections";
import { CopyButton } from "@/components/Ui";

export const metadata = {
  title: "Contact | Focus Group",
  description: "Schedule a consultation with a Focus Group specialist. Offices in Lagos, Abuja and Rivers State. We reply within one business day.",
};

export default function Contact(){
  return (
    <main>
      <PageHero eyebrow="Contact" title="Schedule a consultation" intro="Tell us what you are trying to solve. A Focus Group specialist will respond within one business day."/>

      <section className="py-16 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
          <div>
            <h2 className="text-[1.35rem] font-bold">Direct lines</h2>
            <div className="mt-5 space-y-3">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-[#010ed0]">
                <a href={site.phoneHref} className="flex flex-1 items-center justify-between gap-3">
                  <span className="text-[13px] font-semibold text-slate-500">Phone</span>
                  <span className="text-[14px] font-bold text-[#071033]">{site.phoneDisplay}</span>
                </a>
                <CopyButton value={site.phoneDisplay}/>
              </div>
              <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-[#010ed0]">
                <a href={`mailto:${site.email}`} className="flex flex-1 items-center justify-between gap-3">
                  <span className="text-[13px] font-semibold text-slate-500">Email</span>
                  <span className="text-[14px] font-bold text-[#071033]">{site.email}</span>
                </a>
                <CopyButton value={site.email}/>
              </div>
              <Link href="/client-support" className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 transition hover:border-[#010ed0]">
                <span className="text-[13px] font-semibold text-slate-500">Existing client</span>
                <span className="text-[14px] font-bold text-[#010ed0]">Client support →</span>
              </Link>
            </div>

            <h2 className="mt-10 text-[1.35rem] font-bold">Offices</h2>
            <div className="mt-5">
              <OfficeCards/>
            </div>
          </div>

          <div>
            <h2 className="text-[1.35rem] font-bold">Send an enquiry</h2>
            <p className="mt-1 text-[13.5px] text-slate-500">Fields marked * are required.</p>
            <div className="mt-5"><ContactForm/></div>
          </div>
        </div>
      </section>
    </main>
  );
}
