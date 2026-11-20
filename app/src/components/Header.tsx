"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LiveBadge } from "./Motion";
import ThemeToggle from "./ThemeToggle";

const links = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Our Businesses", "/businesses"],
  ["Our Services", "/services"],
  ["Careers", "/careers"],
  ["Clients & Partners", "/clients"],
  ["FAQs", "/faq"],
];

function isActive(pathname: string, href: string){
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

export default function Header(){
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const pathname = usePathname();

  // Close the mobile menu whenever the route changes.
  useEffect(() => { setOpen(false); }, [pathname]);

  // Escape closes the mobile menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // Header elevation + reading progress.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setScrolled(window.scrollY > 8);
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div className="bg-[#071033] text-white">
        <div className="container-x flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-2 text-[11.5px]">
          <span className="hidden text-white/70 sm:inline">Enterprise ICT · ISO 9001:2015 · Lagos / Abuja / Rivers</span>
          <div className="flex items-center gap-4">
            <LiveBadge/>
            <a href="tel:+2349034922433" className="font-semibold hover:text-white/80">+234 903 492 2433</a>
            <a href="mailto:info@focusgroupng.com" className="hidden text-white/70 hover:text-white sm:inline">info@focusgroupng.com</a>
          </div>
        </div>
      </div>

      <header className={`sticky top-0 z-50 border-b bg-white/95 backdrop-blur transition-shadow duration-300 ${scrolled ? "border-slate-200 shadow-[0_8px_24px_-16px_rgba(7,16,51,.45)]" : "border-slate-200"}`}>
        <div className="container-x flex items-center justify-between gap-4 py-3">
          <Link href="/" className="logo-tile shrink-0" aria-label="Focus Group Limited — home">
            <Image src="/logo.png" alt="Focus Group Limited" width={200} height={52} priority className="h-11 w-auto object-contain"/>
          </Link>

          <nav className="hidden items-center gap-6 text-[13px] font-medium text-slate-700 lg:flex" aria-label="Main">
            {links.map(([t,h]) => {
              const active = isActive(pathname, h);
              return (
                <Link
                  key={h}
                  href={h}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-1 transition hover:text-[#010ed0] ${active ? "text-[#010ed0]" : ""}`}
                >
                  {t}
                  <span className={`absolute -bottom-1 left-0 h-[2px] w-full rounded-full bg-[#010ed0] transition-transform duration-300 ${active ? "scale-x-100" : "scale-x-0"}`}/>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden items-center gap-4 md:flex">
              <Link href="/client-support" className={`text-[13px] font-semibold transition hover:text-[#010ed0] ${isActive(pathname,"/client-support") ? "text-[#010ed0]" : "text-slate-600"}`}>Client Support</Link>
              <Link href="/contact" className="btn btn-primary !px-5 !py-2.5 !text-[13px]">Contact Us</Link>
            </div>

            <ThemeToggle/>

            <button
              onClick={()=>setOpen(!open)}
              className="rounded-lg border border-slate-300 px-3 py-2 text-[13px] font-semibold transition hover:border-[#010ed0] hover:text-[#010ed0] lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        {/* Reading progress, pinned to the bottom edge of the sticky header */}
        <div aria-hidden className="absolute inset-x-0 -bottom-px h-[2px]">
          <div className="h-full origin-left bg-[#010ed0] transition-transform duration-150 ease-out" style={{ transform: `scaleX(${progress})` }}/>
        </div>

        <div id="mobile-menu" hidden={!open} className="border-t border-slate-200 bg-white lg:hidden">
          <nav className="container-x flex flex-col gap-1 py-4" aria-label="Mobile">
            {[...links, ["Client Support","/client-support"], ["Contact Us","/contact"]].map(([t,h]) => {
              const active = isActive(pathname, h);
              return (
                <Link
                  key={h}
                  href={h}
                  onClick={()=>setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-lg px-3 py-2.5 text-[14px] font-medium transition ${active ? "bg-[#f4f6ff] text-[#010ed0]" : "text-slate-700 hover:bg-slate-50"}`}
                >
                  {t}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>
    </>
  );
}
