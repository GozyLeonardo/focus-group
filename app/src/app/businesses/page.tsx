export const dynamic = "force-dynamic";
import Link from "next/link";
import { PageCTA } from "@/components/PageParts";
import { Reveal } from "@/components/Motion";
import BusinessFilter from "@/components/BusinessFilter";

export const metadata = {
  title: "Our Businesses | Focus Group",
  description: "InfraFocus, SoftFocus, SmartFocus, ConnectFocus and SoftSolutions Concept — five specialist ICT companies, one end-to-end partner.",
};

export default function BusinessesPage(){
  return (
    <main>
      <section className="relative overflow-hidden border-b border-[#0a17e6] bg-[#010ed0] py-16 text-white sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(45rem_25rem_at_85%_-20%,rgba(255,255,255,.22),transparent_65%)]" />
        <div className="container-x relative">
          <p className="eyebrow !text-white/80">The group</p>
          <h1 className="mt-3 max-w-3xl text-[clamp(2rem,4vw,3.25rem)] font-bold leading-tight">Five specialist businesses. One end-to-end partner.</h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/85">
            Each company owns a discipline — hardware and infrastructure, software and automation, smart buildings, connectivity, and software products — and all five operate under one ISO 9001:2015 quality system. Filter by what you need.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-x">
          <BusinessFilter/>
        </div>
      </section>

      <PageCTA title="Not sure which business you need?" body="Tell us the problem — we will route you to the right specialist inside the group." label="Talk to us"/>
    </main>
  );
}
