import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Preloader from "@/components/Preloader";
import RoutePreloader from "@/components/RoutePreloader";
import { BackToTop } from "@/components/Ui";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets:["latin"], variable:"--font-inter", display:"swap" });
const display = Plus_Jakarta_Sans({ subsets:["latin"], variable:"--font-jakarta", display:"swap" });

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
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${display.variable}`}>
      <body>
        {/* Applies the stored theme before anything paints, so there is no flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('fg-theme');var d=s?s==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d){document.documentElement.classList.add('dark');}document.documentElement.style.colorScheme=d?'dark':'light';}catch(e){}})();`,
          }}
        />
        <noscript>
          <style>{`
            [style*="opacity:0"], [style*="opacity: 0"] { opacity: 1 !important; transform: none !important; }
            .preloader { display: none !important; }
          `}</style>
        </noscript>
        <Preloader/>
        <RoutePreloader/>
        <Header/>
        {children}
        <Footer/>
        <BackToTop/>
      </body>
    </html>
  );
}
