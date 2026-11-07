import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import Preloader from "@/components/Preloader";
import RoutePreloader from "@/components/RoutePreloader";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets:["latin"], variable:"--font-inter", display:"swap" });
const sora = Sora({ subsets:["latin"], variable:"--font-sora", display:"swap" });

export const dynamic = "force-dynamic";
export const dynamicParams = true;
export const runtime = "nodejs";
export const revalidate = 0;
export const fetchCache = "force-no-store";

export const metadata: Metadata = {
  title: "Focus Group | End-to-End ICT Solutions in Nigeria",
  description: "Focus Group Limited — Simplifying IT for a complex world. Enterprise ICT, infrastructure, software and managed services across Nigeria. ISO 9001:2015.",
  metadataBase: new URL("https://www.focusgroupng.net"),
  openGraph: { title: "Focus Group | End-to-End ICT Solutions in Nigeria", description: "End-to-end ICT solutions and services to solve present and future problems.", url: "https://www.focusgroupng.net/", siteName: "Focus Group", images: ["/logo.png"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }){
  return <html lang="en" className={`${inter.variable} ${sora.variable}`}><body><Preloader/><RoutePreloader/><Header/>{children}<Footer/></body></html>;
}
