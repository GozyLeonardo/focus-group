export const dynamic = "force-dynamic";
import Link from "next/link";
import { site } from "@/data/site";
import { PageHero, PageCTA } from "@/components/PageParts";
import { Faq } from "@/components/Sections";

export const metadata = { title: "FAQ | Focus Group" };

export default function FaqPage(){
  return (
    <main>
      <PageHero eyebrow="FAQ" title="Frequently asked questions" intro="Quick answers about our products, services and support."/>
      <Faq/>
      <PageCTA title="Still have a question?" body="Send it to our team and we will answer directly."/>
    </main>
  );
}
