export const dynamic = "force-dynamic";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";
import { PageHero, PageCTA } from "@/components/PageParts";

export const metadata = {
  title: "From the President | Focus Group",
  description: "Dr. Oladipo Raji on a decade of Focus Group: bridging the digital divide, building homegrown expertise and what the next decade demands.",
};

export default function President(){
  return (
    <main>
      <PageHero
        eyebrow="From the president"
        title="What is possible when vision aligns with execution."
        intro="The welcome message from Dr. Oladipo Raji, President and CEO of Focus Group Limited, given in full."
      />

      <section className="py-16 sm:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="overflow-hidden rounded-3xl bg-slate-100">
              <Image
                src={site.ceo.photo}
                alt={site.ceo.name}
                width={820}
                height={1024}
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
            <p className="mt-5 font-display text-base font-bold">{site.ceo.name}</p>
            <p className="text-sm text-slate-500">{site.ceo.title}</p>
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-slate-500">{site.president.signature}</p>
          </div>

          <article className="max-w-2xl">
            {site.president.fullSpeech.map((paragraph, i) => (
              <p key={i} className="mt-5 text-[15.5px] leading-relaxed text-slate-600">
                {paragraph}
              </p>
            ))}

            <div className="mt-9 border-t border-slate-200 pt-6">
              <p className="font-display text-base font-bold">{site.ceo.name}</p>
              <p className="text-sm text-slate-500">{site.ceo.title}</p>
              <p className="mt-4 text-[11.5px] font-semibold uppercase tracking-[.1em] text-slate-400">{site.president.source}</p>
            </div>

            <Link href="/" className="mt-8 inline-flex items-center gap-2 text-[13px] font-bold text-[#010ed0] transition hover:gap-3">
              ← Back to the homepage
            </Link>
          </article>
        </div>
      </section>

      <PageCTA
        title="Talk to the group"
        body="Tell us what is failing, and we will bring the right specialists from across the five businesses."
      />
    </main>
  );
}
