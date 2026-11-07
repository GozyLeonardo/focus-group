export const dynamic = "force-dynamic";
import { Hero, Businesses, Why, Services, Leadership, Process, Coverage, Faq, CTA } from "@/components/Sections";

export default function Home(){
  return (
    <main>
      <Hero/>
      <Businesses/>
      <Why/>
      <Services/>
      <Leadership/>
      <Process/>
      <Coverage/>
      <Faq/>
      <CTA/>
    </main>
  );
}
