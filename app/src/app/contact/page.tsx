export const dynamic = "force-dynamic";
import Link from "next/link";
import { site } from "@/data/site";
import { PageHero } from "@/components/PageParts";
import { ContactForm } from "@/components/Sections";
import { OfficeCards } from "@/components/PageParts";

export const metadata = { title: "Contact | Focus Group" };

export default function Contact(){
  return (
    <main>
      <PageHero eyebrow="Contact" title="Schedule a consultation" intro="Tell us what you are trying to solve. A Focus Group specialist will respond within one business day."/>

      <section className="py-16 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
          <div>
            <h2 className="text-[1.35rem] font-bold">Direct lines</h2>
            <div className="mt-5 space-y-3">
              <a href={site.phoneHref} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 transition hover:border-[#010ed0]">
                <span className="text-[13px] font-semibold text-slate-500">Phone</span>
                <span className="text-[14px] font-bold text-[#071033]">{site.phoneDisplay}</span>
              </a>
              <a href={`mailto:${site.email}`} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 transition hover:border-[#010ed0]">
                <span className="text-[13px] font-semibold text-slate-500">Email</span>
                <span className="text-[14px] font-bold text-[#071033]">{site.email}</span>
              </a>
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
            <div className="mt-5"><ContactForm/></div>
          </div>
        </div>
      </section>
    </main>
  );
}
