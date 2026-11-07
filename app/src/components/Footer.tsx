import Link from "next/link"; import Image from "next/image"; import { site } from "@/data/site";
export default function Footer(){
  return <footer className="bg-[#071033] text-white">
    <div className="container-x grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-5">
      <div className="lg:col-span-2"><div className="inline-block rounded-xl bg-white p-3"><Image src="/logo.png" alt="Focus Group" width={180} height={48} className="h-10 w-auto object-contain"/></div><p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">{site.description}</p><p className="mt-4 text-xs font-bold tracking-[.15em] uppercase text-white/50">ISO 9001:2015 · QMS Policy</p><Link href="/contact" className="btn btn-primary mt-6 !px-5 !py-3 text-sm">Schedule Consultation</Link></div>
      <div><h3 className="font-display font-bold">Our Businesses</h3><ul className="mt-4 space-y-2.5 text-sm text-white/65">{site.businesses.map(b=><li key={b.slug}><Link className="hover:text-white" href={`/businesses/${b.slug}`}>{b.name}</Link></li>)}<li><Link className="hover:text-white" href="/businesses">All businesses</Link></li></ul></div>
      <div><h3 className="font-display font-bold">Our Solutions</h3><ul className="mt-4 space-y-2.5 text-sm text-white/65">{site.services.map(s=><li key={s.slug}><Link className="hover:text-white" href={`/services/${s.slug}`}>{s.name}</Link></li>)}<li><Link className="hover:text-white" href="/faq">FAQs</Link></li></ul></div>
      <div><h3 className="font-display font-bold">Offices</h3>{site.offices.map(o=>(<div key={o.name} className="mt-4 text-sm text-white/65"><p className="font-semibold text-white">{o.name}</p>{o.lines.map(l=><p key={l}>{l}</p>)}</div>))}<p className="mt-4 text-sm text-white/65">T: {site.phoneDisplay}<br/>E: {site.email}<br/>{site.website}</p></div>
    </div>
    <div className="border-t border-white/10"><div className="container-x flex flex-col sm:flex-row items-center justify-between gap-3 py-5 text-xs text-white/50"><span>© {new Date().getFullYear()} Focus Group Limited. Simplifying IT for a complex world.</span><span>Privacy · Terms · Client Support</span></div></div>
  </footer>;
}
