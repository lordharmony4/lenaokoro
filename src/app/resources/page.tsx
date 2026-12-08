import type { Metadata } from "next";
import { Check, Mail } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Newsletter } from "@/components/Newsletter";
import { resources, site } from "@/data/content";

export const metadata: Metadata = { title: resources.title, description: resources.lead };

const tones = {
  forest: "bg-sage-deep text-sand",
  ink: "bg-ink text-sand",
  sage: "bg-sage-pale text-ink",
} as const;

export default function ResourcesPage() {
  return (
    <>
      <PageHero tone="moss" eyebrow="Resources" title="Tools I use with clients, free to request." lead={resources.lead} crumbs={[{ label: "Resources" }]} />
      <section className="section-y">
        <div className="container-page grid gap-x-10 gap-y-16 md:grid-cols-3">
          {resources.items.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.1}>
              <article className="flex h-full flex-col">
                <div className={`flex aspect-[3/4] flex-col justify-between p-8 ${tones[r.tone]}`} aria-hidden>
                  <span className="text-xs uppercase tracking-eyebrow opacity-70">{site.name}</span>
                  <span className="font-serif text-3xl leading-tight sm:text-4xl">{r.title}</span>
                  <span className="text-xs opacity-70">{r.format}</span>
                </div>
                <h2 className="heading mt-8 text-2xl">{r.title}</h2>
                <p className="mt-3 text-ink-soft">{r.description}</p>
                <ul className="mt-5 space-y-2 text-sm">
                  {r.inside.map((x) => (
                    <li key={x} className="flex gap-3">
                      <Check size={16} className="mt-0.5 shrink-0 text-clay" aria-hidden /> {x}
                    </li>
                  ))}
                </ul>
                <a
                  href={`mailto:${site.email}?subject=${encodeURIComponent(`Please send: ${r.title}`)}`}
                  className="mt-auto inline-flex items-center gap-2 self-start border-b border-ink/30 pb-1 pt-8 text-sm hover:border-clay"
                >
                  <Mail size={14} aria-hidden /> Request this resource
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <Newsletter />
    </>
  );
}
