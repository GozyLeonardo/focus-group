"use client";
import Link from "next/link"; import Image from "next/image"; import { useState } from "react";
import { LiveBadge } from "./Motion";
const links=[["Home","/"],["About Us","/about"],["Careers","/careers"],["Company","/solutions"],["Our Solutions","/services"],["Our Businesses","/businesses/infrafocus"],["Clients & Partners","/clients"],["Contact","/contact"],["Faq","/faq"]];
export default function Header(){
  const [open,setOpen]=useState(false);
  return <><div className="bg-[#071033] text-white text-xs"><div className="container-x flex flex-wrap items-center justify-between gap-3 py-2"><span className="text-white/80">Enterprise ICT · ISO 9001:2015 · Lagos / Abuja / Rivers</span><div className="flex items-center gap-4"><LiveBadge/><a href="tel:+2349034922433" className="font-semibold">+234 903 492 2433</a><a href="mailto:info@focusgroupng.com" className="hidden sm:inline text-white/80">info@focusgroupng.com</a></div></div></div>
  <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur">
    <div className="container-x flex items-center justify-between gap-4 py-3">
      <Link href="/" className="shrink-0"><Image src="/logo.png" alt="Focus Group Limited" width={190} height={50} className="h-10 w-auto object-contain"/></Link>
      <nav className="hidden xl:flex items-center gap-5 text-[13px] font-medium text-slate-700">{links.slice(0,7).map(([t,h])=><Link key={t} href={h} className="hover:text-[#010ed0] transition">{t}</Link>)}</nav>
      <div className="hidden md:flex items-center gap-3"><Link href="/client-support" className="text-sm font-semibold text-slate-700 hover:text-[#010ed0]">Client Support</Link><Link href="/contact" className="btn btn-primary !py-2.5 !px-5 text-sm">Contact Us</Link></div>
      <button onClick={()=>setOpen(!open)} className="xl:hidden rounded-lg border px-3 py-2 text-sm font-semibold" aria-label="Menu">Menu</button>
    </div>
    {open&&<nav className="xl:hidden border-t px-5 py-4 flex flex-col gap-3 bg-white">{links.map(([t,h])=><Link key={t} onClick={()=>setOpen(false)} href={h} className="font-medium">{t}</Link>)}<Link href="/contact" onClick={()=>setOpen(false)} className="btn btn-primary w-fit mt-2">Contact Us</Link></nav>}
  </header></>;
}
