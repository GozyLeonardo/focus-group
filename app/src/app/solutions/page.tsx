export const dynamic = "force-dynamic";
import Link from "next/link";
import { site } from "@/data/site";
import { PageHero, PageCTA } from "@/components/PageParts";
import { Businesses, Services } from "@/components/Sections";

export const metadata = {
  title: "Our Solutions | Focus Group",
  description: "End-to-end ICT under one accountable partner — infrastructure, connectivity, software, cybersecurity and mobile.",
};

export default function Solutions(){
  return (
    <main>
      <PageHero eyebrow="Solutions" title="End-to-end ICT, under one accountable partner." intro={site.description}>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/businesses" className="btn bg-white text-[#071033] hover:bg-slate-100">Our businesses</Link>
          <Link href="/services" className="btn border border-white/30 text-white hover:bg-white/10">Our services</Link>
        </div>
      </PageHero>
      <Businesses/>
      <Services/>
      <PageCTA title="Ready to scope a solution?" body="Talk to a specialist about your environment, constraints and timeline."/>
    </main>
  );
}
