export const dynamic = "force-dynamic";
import Link from "next/link";
import { site } from "@/data/site";
import { PageHero, PageCTA } from "@/components/PageParts";

export const metadata = { title: "Careers | Focus Group" };

const roles = [
  { title: "Network & Infrastructure Engineer", location: "Lagos", type: "Full-time" },
  { title: "Cybersecurity Analyst", location: "Abuja", type: "Full-time" },
  { title: "Software Engineer (Web)", location: "Lagos", type: "Full-time" },
  { title: "Managed Services Support Engineer", location: "Rivers", type: "Full-time" },
];

export default function Careers(){
  return (
    <main>
      <PageHero eyebrow="Careers" title="Create a great career and grow your future with Focus Group" intro="We hire across infrastructure, security, software and managed services — in Lagos, Abuja and Rivers State."/>

      <section className="py-16 sm:py-20">
        <div className="container-x max-w-4xl">
          <h2 className="text-[1.35rem] font-bold">Open positions</h2>
          <div className="mt-6 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
            {roles.map(r=>(
              <div key={r.title} className="flex flex-col gap-2 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-display text-[15px] font-bold">{r.title}</p>
                  <p className="text-[13px] text-slate-500">{r.location} · {r.type}</p>
                </div>
                <a href={`mailto:${site.email}?subject=${encodeURIComponent(`Application: ${r.title}`)}`} className="btn btn-outline !px-4 !py-2 !text-[13px] w-fit">Apply</a>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[14px] text-slate-600">
            Do not see your role? Send your CV to <a href={`mailto:${site.email}`} className="font-semibold text-[#010ed0]">{site.email}</a>.
          </p>
        </div>
      </section>

      <PageCTA title="Questions about a role?" body="Our people team can tell you more about the process, the teams and what it is like to work here." label="Contact the people team"/>
    </main>
  );
}
