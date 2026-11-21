import Link from "next/link";
import Image from "next/image";
import { site } from "@/data/site";

const ICONS: Record<string, React.ReactNode> = {
  facebook: <path d="M14 8.5h2.5V5.6c-.43-.06-1.9-.18-3.63-.18-3.6 0-6.06 2.2-6.06 6.24V14H3.9v3.24h2.91V24h3.5v-6.76h2.92L13.7 14h-3.39v-2.06c0-1.95.54-3.44 3.69-3.44Z" />,
  instagram: <path d="M12 2.2c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.8 3.8 0 0 1-1.38-.9 3.8 3.8 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.21 15.58 2.2 15.2 2.2 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.21 8.8 2.2 12 2.2Zm0 1.8c-3.15 0-3.5.01-4.74.07-1.14.05-1.76.24-2.17.4-.55.21-.94.47-1.35.88-.41.41-.67.8-.88 1.35-.16.41-.35 1.03-.4 2.17C2.4 10.11 2.39 10.46 2.39 12s.01 1.89.07 3.13c.05 1.14.24 1.76.4 2.17.21.55.47.94.88 1.35.41.41.8.67 1.35.88.41.16 1.03.35 2.17.4 1.24.06 1.59.07 4.74.07s3.5-.01 4.74-.07c1.14-.05 1.76-.24 2.17-.4.55-.21.94-.47 1.35-.88.41-.41.67-.8.88-1.35.16-.41.35-1.03.4-2.17.06-1.24.07-1.59.07-3.13s-.01-1.89-.07-3.13c-.05-1.14-.24-1.76-.4-2.17a3.6 3.6 0 0 0-.88-1.35 3.6 3.6 0 0 0-1.35-.88c-.41-.16-1.03-.35-2.17-.4C15.5 4.01 15.15 4 12 4Zm0 3.14a4.86 4.86 0 1 1 0 9.72 4.86 4.86 0 0 1 0-9.72Zm0 1.8a3.06 3.06 0 1 0 0 6.12 3.06 3.06 0 0 0 0-6.12Zm5.06-2.1a1.14 1.14 0 1 1 0 2.28 1.14 1.14 0 0 1 0-2.28Z" />,
  linkedin: <path d="M6.94 8.5H3.56V21h3.38V8.5ZM5.25 3a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM21 13.9c0-3.35-1.79-4.9-4.17-4.9-1.93 0-2.79 1.06-3.27 1.8V8.5H10.2c.04.95 0 12.5 0 12.5h3.38v-6.98c0-.3.02-.61.11-.83.24-.6.79-1.23 1.72-1.23 1.21 0 1.7.93 1.7 2.28V21H21v-7.1Z" />,
  x: <path d="M17.53 3h3.2l-6.99 7.99L22 21h-6.44l-5.04-6.6L4.75 21H1.55l7.48-8.55L2 3h6.6l4.56 6.03L17.53 3Zm-1.12 16.06h1.77L7.68 4.84H5.78l10.63 14.22Z" />,
  tiktok: <path d="M16.6 2h-3.3v13.2a2.6 2.6 0 1 1-2.6-2.6c.27 0 .53.04.78.12V9.3a5.9 5.9 0 0 0-.78-.05 5.95 5.95 0 1 0 5.95 5.95V8.9a6.9 6.9 0 0 0 4.05 1.3V6.9a3.35 3.35 0 0 1-3.35-3.35V2Z" />,
};

function SocialIcon({ name }: { name: string }){
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      {ICONS[name] ?? null}
    </svg>
  );
}

export default function Footer(){
  return <footer className="bg-[#071033] text-white">
    <div className="container-x grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-5">
      <div className="lg:col-span-2"><div className="logo-surface inline-block rounded-xl p-3"><Image src="/logo.png" alt="Focus Group" width={180} height={48} className="h-10 w-auto object-contain"/></div><p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">{site.description}</p>

        <ul className="mt-5 flex flex-wrap items-center gap-2" aria-label="Focus Group on social media">
          {site.social.map(s=>(
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Focus Group on ${s.label}`}
                title={s.label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/70 transition hover:border-white/45 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <SocialIcon name={s.icon}/>
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-4 text-xs font-bold tracking-[.15em] uppercase text-white/50">ISO 9001:2015 · QMS Policy</p><Link href="/contact" className="btn btn-primary mt-6 !px-5 !py-3 text-sm">Schedule a consultation</Link></div>
      <div><h3 className="font-display font-bold">Our Businesses</h3><ul className="mt-4 space-y-1 text-sm text-white/65">{site.businesses.map(b=><li key={b.slug}><Link className="inline-block py-1.5 hover:text-white" href={`/businesses/${b.slug}`}>{b.name}</Link></li>)}<li><Link className="inline-block py-1.5 hover:text-white" href="/businesses">All businesses</Link></li></ul></div>
      <div><h3 className="font-display font-bold">Our Services</h3><ul className="mt-4 space-y-1 text-sm text-white/65">{site.services.map(s=><li key={s.slug}><Link className="inline-block py-1.5 hover:text-white" href={`/services/${s.slug}`}>{s.name}</Link></li>)}<li><Link className="inline-block py-1.5 hover:text-white" href="/solutions">Solutions overview</Link></li><li><Link className="inline-block py-1.5 hover:text-white" href="/faq">FAQs</Link></li></ul></div>
      <div><h3 className="font-display font-bold">Offices</h3>{site.offices.map(o=>(<div key={o.name} className="mt-4 text-sm text-white/65"><p className="font-semibold text-white">{o.name}</p>{o.lines.map(l=><p key={l}>{l}</p>)}</div>))}<p className="mt-4 text-sm text-white/65"><a className="inline-block py-1.5 hover:text-white" href={site.phoneHref}>T: {site.phoneDisplay}</a><br/><a className="inline-block py-1.5 hover:text-white" href={`mailto:${site.email}`}>E: {site.email}</a><br/><a className="inline-block py-1.5 hover:text-white" href={site.website} target="_blank" rel="noopener noreferrer">{site.website.replace("https://","")}</a></p></div>
    </div>
    <div className="border-t border-white/10"><div className="container-x flex flex-col sm:flex-row items-center justify-between gap-3 py-5 text-xs text-white/50"><span>© {new Date().getFullYear()} Focus Group Limited. Simplifying IT for a complex world.</span><span className="flex items-center gap-3"><Link className="inline-block py-1.5 hover:text-white" href="/client-support">Client Support</Link><span aria-hidden>·</span><Link className="inline-block py-1.5 hover:text-white" href="/faq">FAQs</Link><span aria-hidden>·</span><Link className="inline-block py-1.5 hover:text-white" href="/contact">Contact</Link></span></div></div>
  </footer>;
}
