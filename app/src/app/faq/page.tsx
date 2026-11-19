export const dynamic = "force-dynamic";
import { PageHero, PageCTA } from "@/components/PageParts";
import { Faq } from "@/components/Sections";

export const metadata = {
  title: "FAQ | Focus Group",
  description: "Quick answers about Focus Group services, offices, support routes and ISO 9001:2015 certification.",
};

export default function FaqPage(){
  return (
    <main>
      <PageHero eyebrow="FAQ" title="Frequently asked questions" intro="Quick answers about our products, services and support. Search below, or ask us directly."/>
      <Faq searchable showHeading={false}/>
      <PageCTA title="Still have a question?" body="Send it to our team and we will answer directly."/>
    </main>
  );
}
