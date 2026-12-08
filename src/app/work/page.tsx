import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Faq } from "@/components/Faq";
import { Approach } from "@/components/Approach";
import { CtaBand } from "@/components/CtaBand";
import { services } from "@/data/content";

export const metadata: Metadata = { title: "Work", description: services.intro };

export default function WorkPage() {
  return (
    <>
      <PageHero tone="sage" eyebrow="Work" title="Three engagements, each with a clear outcome." lead={services.intro} crumbs={[{ label: "Work" }]} />

      <section className="section-y">
        <div className="container-page">
          {services.items.map((s, i) => (
            <Reveal key={s.slug}>
              <Link href={`/work/${s.slug}`} className="group grid gap-6 border-t border-ink py-12 lg:grid-cols-12 lg:gap-12">
                <span className="font-serif text-xl text-clay-dark lg:col-span-1">0{i + 1}</span>
                <div className="lg:col-span-5">
                  <h2 className="heading text-4xl transition-colors group-hover:text-clay-dark sm:text-5xl">{s.title}</h2>
                  <p className="mt-4 inline-flex items-center gap-2 text-sm text-ink-soft">
                    <Clock size={14} aria-hidden /> {s.duration}
                  </p>
                </div>
                <div className="lg:col-span-4">
                  <p className="text-ink-soft">{s.description}</p>
                  <ul className="mt-5 space-y-2 text-sm">
                    {s.outcomes.map((o) => (
                      <li key={o} className="border-l-2 border-clay pl-3">{o}</li>
                    ))}
                  </ul>
                </div>
                <div className="flex items-end justify-between lg:col-span-2 lg:flex-col lg:items-end">
                  <p className="font-serif text-3xl">{s.price}</p>
                  <ArrowUpRight size={24} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden />
                </div>
              </Link>
            </Reveal>
          ))}
          <div className="border-t border-ink" />
        </div>
      </section>

      <Approach />

      <section className="section-y bg-blush/50">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">Questions</p>
            <h2 className="heading mt-5 text-4xl sm:text-5xl">Before you decide</h2>
          </Reveal>
          <div className="lg:col-span-8"><Faq /></div>
        </div>
      </section>
      <CtaBand tone="forest" />
    </>
  );
}
