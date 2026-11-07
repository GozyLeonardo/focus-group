"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const links=[["Home","/"],["About Us","/about"],["Careers","/careers"],["Company","/solutions"],["Our Solutions","/services"],["Clients & Partners","/clients"],["Contact","/contact"],["Faq","/faq"]];

export default function Header(){
  const [open,setOpen]=useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#04061a]/85 backdrop-blur-xl text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3">
        <Link href="/" className="rounded-xl bg-white px-3 py-2"><Image src="/logo.png" alt="Focus Group" width={180} height={48} className="h-9 w-auto object-contain"/></Link>
        <nav className="hidden lg:flex items-center gap-5 text-sm text-white/85">{links.map(([t,h])=><Link key={h} href={h} className="hover:text-white hover:underline underline-offset-4">{t}</Link>)}</nav>
        <div className="hidden md:flex items-center gap-3">
          <a href="tel:+2349034922433" className="text-sm font-semibold">+234 903 492 2433</a>
          <Link href="/contact" className="btn-primary !py-2 !px-4 text-sm">Contact Us</Link>
          <Link href="/client-support" className="rounded-full bg-white/10 px-4 py-2 text-sm">Client Support</Link>
        </div>
        <button onClick={()=>setOpen(!open)} className="lg:hidden rounded-lg bg-white/10 px-3 py-2" aria-label="Menu">Menu</button>
      </div>
      {open && <nav className="lg:hidden border-t border-white/10 px-5 py-4 flex flex-col gap-3">{links.map(([t,h])=><Link key={h} onClick={()=>setOpen(false)} href={h}>{t}</Link>)}<Link href="/contact" className="btn-primary w-fit">Contact Us</Link></nav>}
    </header>
  );
}
