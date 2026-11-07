"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { LiveBadge } from "./Motion";

const links = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Our Businesses", "/businesses"],
  ["Our Solutions", "/services"],
  ["Careers", "/careers"],
  ["Clients & Partners", "/clients"],
  ["FAQs", "/faq"],
];

export default function Header(){
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="bg-[#071033] text-white">
        <div className="container-x flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-2 text-[11.5px]">
          <span className="hidden text-white/70 sm:inline">Enterprise ICT · ISO 9001:2015 · Lagos / Abuja / Rivers</span>
          <span className="text-white/70 sm:hidden">ISO 9001:2015 · RC 1511690</span>
          <div className="flex items-center gap-4">
            <LiveBadge/>
            <a href="tel:+2349034922433" className="font-semibold hover:text-white/80">+234 903 492 2433</a>
            <a href="mailto:info@focusgroupng.com" className="hidden text-white/70 hover:text-white sm:inline">info@focusgroupng.com</a>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="container-x flex items-center justify-between gap-4 py-3">
          <Link href="/" className="shrink-0" aria-label="Focus Group Limited — home">
            <Image src="/logo.png" alt="Focus Group Limited" width={200} height={52} priority className="h-11 w-auto object-contain"/>
          </Link>

          <nav className="hidden items-center gap-6 text-[13px] font-medium text-slate-700 lg:flex">
            {links.map(([t,h]) => (
              <Link key={h} href={h} className="transition hover:text-[#010ed0]">{t}</Link>
            ))}
          </nav>

          <div className="hidden items-center gap-4 md:flex">
            <Link href="/client-support" className="text-[13px] font-semibold text-slate-600 transition hover:text-[#010ed0]">Client Support</Link>
            <Link href="/contact" className="btn btn-primary !px-5 !py-2.5 !text-[13px]">Contact Us</Link>
          </div>

          <button
            onClick={()=>setOpen(!open)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-[13px] font-semibold lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>

        {open && (
          <nav className="border-t border-slate-200 bg-white px-5 py-4 lg:hidden">
            <div className="flex flex-col gap-1">
              {[...links, ["Client Support","/client-support"], ["Contact Us","/contact"]].map(([t,h]) => (
                <Link key={h} href={h} onClick={()=>setOpen(false)} className="rounded-lg px-3 py-2.5 text-[14px] font-medium text-slate-700 hover:bg-slate-50">
                  {t}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
