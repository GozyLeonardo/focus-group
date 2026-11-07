import { site } from "@/data/site";
export const metadata={title:"About Us | Focus Group"};
export default function About(){return <main className="mx-auto max-w-5xl px-5 py-14"><p className="chip">Who we are</p><h1 className="mt-3 text-5xl font-bold">Simplifying IT for a complex world.</h1><p className="mt-6 text-lg text-slate-700">{site.description}</p><div className="mt-8 rounded-2xl bg-[#0a0d31] p-6 text-white"><p className="font-bold">QMS POLICY</p><p className="mt-2 text-white/80">{site.qms}</p></div><p className="mt-6">Led by {site.ceo.name}, {site.ceo.title}.</p></main>;}
