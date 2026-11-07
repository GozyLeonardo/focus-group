import { ContactForm } from "@/components/Sections";
import { site } from "@/data/site";
export const metadata={title:"Contact | Focus Group"};
export default function Contact(){return <main className="mx-auto max-w-7xl px-5 py-14 grid gap-10 lg:grid-cols-2"><div><p className="chip">Contact</p><h1 className="mt-3 text-5xl font-bold">Schedule Consultation</h1><p className="mt-4 text-slate-700">Head Office: Block 75 Plot 15, Ichie Mike Ejezie, Off Fola Osibo, Lekki Phase 1, Lagos<br/>T: {site.phoneDisplay} · E: {site.email}</p><div className="mt-6 space-y-4">{site.offices.map(o=>(<div key={o.name} className="rounded-2xl border bg-white p-5"><p className="font-bold">{o.name}</p>{o.lines.map(l=><p key={l} className="text-sm text-slate-600">{l}</p>)}</div>))}</div></div><ContactForm/></main>;}
