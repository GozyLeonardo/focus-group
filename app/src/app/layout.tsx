import type { Metadata } from "next";
import "./globals.css";
import Preloader from "@/components/Preloader";
import RoutePreloader from "@/components/RoutePreloader";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// DYNAMIC — no static prerender. Every request hits the server.
export const dynamic = "force-dynamic";
export const dynamicParams = true;
export const runtime = "nodejs";
export const revalidate = 0;
export const fetchCache = "force-no-store";

export const metadata: Metadata = {
  title: "Focus Group | End-to-End ICT Solutions in Nigeria",
  description: "Focus Group Limited — Simplifying IT for a complex world. Dynamic, real-time ICT solutions.",
  metadataBase: new URL("https://www.focusgroupng.net"),
  openGraph: { title: "Focus Group | End-to-End ICT Solutions in Nigeria", description: "End-to-end ICT solutions and services.", url: "https://www.focusgroupng.net/", siteName: "Focus Group", images: ["/logo.png"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }){
  return <html lang="en"><body><Preloader/><RoutePreloader/><Header/>{children}<Footer/></body></html>;
}
