export const dynamic = "force-dynamic";
import { site } from "@/data/site";
import { PageHero, PageCTA } from "@/components/PageParts";

export const metadata = {
  title: "Careers | Focus Group",
  description: "Open roles across infrastructure, cybersecurity, software and managed services — in Lagos, FCT and Rivers State.",
};

const roles = [
  {
    title: "Network & Infrastructure Engineer",
    location: "Lagos",
    type: "Full-time",
    summary: "Design, deploy and support the networks and server rooms our clients depend on.",
    points: ["Cisco / Fortinet routing and switching", "Virtualisation and data-centre operations", "On-site delivery with the InfraFocus team"],
  },
  {
    title: "Cybersecurity Analyst",
    location: "FCT",
    type: "Full-time",
    summary: "Assess client environments, hunt for weaknesses and help close them properly.",
    points: ["Vulnerability assessment and remediation", "Security architecture reviews", "Incident response support with SmartFocus"],
  },
  {
    title: "Software Engineer (Web)",
    location: "Lagos",
    type: "Full-time",
    summary: "Build the platforms and products clients actually use every day.",
    points: ["TypeScript, React and Node", "Accessibility and performance by default", "Delivery alongside the SoftFocus team"],
  },
  {
    title: "Managed Services Support Engineer",
    location: "Rivers",
    type: "Full-time",
    summary: "Be the first line our clients reach — and the reason their systems stay up.",
    points: ["Monitoring, triage and escalation", "Clear written updates to clients", "Service desk hours with the ConnectFocus team"],
  },
];

export default function Careers(){
  return (
    <main>
      <PageHero eyebrow="Careers" title="Build a career on work that matters." intro="We hire across infrastructure, cybersecurity, software and managed services — in Lagos, FCT and Rivers State. Real systems, real clients, real ownership."/>

      <section className="py-16 sm:py-20">
        <div className="container-x max-w-4xl">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-[1.35rem] font-bold">Open positions</h2>
            <p className="text-[13px] text-slate-500">{roles.length} roles open</p>
          </div>

          <div className="mt-6 space-y-3">
            {roles.map(r=>(
              <details key={r.title} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white open:border-[#010ed0] open:shadow-sm">
                <summary className="flex cursor-pointer list-none flex-col gap-2 p-5 marker:hidden sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-display text-[15px] font-bold">{r.title}</p>
                    <p className="text-[13px] text-slate-500">{r.location} · {r.type}</p>
                  </div>
                  <span className="flex items-center gap-2 text-[12px] font-bold text-[#010ed0]">
                    <span className="group-open:hidden">View role</span>
                    <span className="hidden group-open:inline">Hide role</span>
                    <span className="transition group-open:rotate-180">▾</span>
                  </span>
                </summary>
                <div className="border-t border-slate-100 px-5 pb-5 pt-4">
                  <p className="text-[14px] leading-relaxed text-slate-600">{r.summary}</p>
                  <ul className="mt-3 space-y-1.5">
                    {r.points.map(p=>(
                      <li key={p} className="flex gap-2 text-[13.5px] leading-relaxed text-slate-600">
                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#010ed0]"/>
                        {p}
                      </li>
                    ))}
                  </ul>
                  <a href={`mailto:${site.recruitmentEmail}?subject=${encodeURIComponent(`Application: ${r.title}`)}`} className="btn btn-primary mt-5 !px-4 !py-2.5 !text-[13px]">Apply for this role</a>
                </div>
              </details>
            ))}
          </div>

          <p className="mt-6 text-[14px] text-slate-600">
            Don&apos;t see your role? Send your CV to <a href={`mailto:${site.recruitmentEmail}`} className="font-semibold text-[#010ed0] underline-offset-2 hover:underline">{site.recruitmentEmail}</a> and tell us what you would build.
          </p>
        </div>
      </section>

      <PageCTA title="Questions about a role?" body="Our people team can tell you more about the process, the teams and what it's like to work here." label="Contact the people team"/>
    </main>
  );
}
