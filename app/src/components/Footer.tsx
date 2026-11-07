import Link from "next/link";
import Image from "next/image";
import { site } from "@/data/site";

export default function Footer(){
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-4">
        <div><div className="inline-block rounded-xl bg-white p-3"><Image src="/logo.png" alt="Focus Group" width={180} height={48} className="h-10 w-auto object-contain"/></div>
        <p className="mt-4 text-sm text-white/70">{site.description}</p>
        <Link href="/contact" className="btn-primary mt-5 !px-5 !py-2.5 text-sm">Schedule Consultation</Link></div>
        <div><h3 className="font-bold">Our Businesses</h3><ul className="mt-3 space-y-2 text-sm text-white/70">{site.businesses.map(b=><li key={b.slug}><Link href={`/businesses/${b.slug}`}>{b.name}</Link></li>)}</ul></div>
        <div><h3 className="font-bold">Our Solutions</h3><ul className="mt-3 space-y-2 text-sm text-white/70">{site.services.map(s=><li key={s.slug}><Link href={`/services/${s.slug}`}>{s.name}</Link></li>)}</ul></div>
        <div><h3 className="font-bold">Offices</h3>{site.offices.map(o=>(<div key={o.name} className="mt-3 text-sm text-white/70"><p className="text-white font-semibold">{o.name}</p>{o.lines.map(l=><p key={l}>{l}</p>)}</div>))}<p className="mt-3 text-sm">T: {site.phoneDisplay}<br/>E: {site.email}<br/>{site.website}</p></div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/50">© {new Date().getFullYear()} Focus Group Limited. ISO 9001:2015 QMS. Simplifying IT for a complex world.</div>
    </footer>
  );
}
