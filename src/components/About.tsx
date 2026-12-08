import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { about, images } from "@/data/content";
import { CountUp } from "./CountUp";
import { OvalPortrait } from "./OvalPortrait";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="intro" className="section-y">
      <div className="container-page grid items-center gap-20 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <OvalPortrait src={images.portrait.src} alt={images.portrait.alt} />
        </div>

        <div className="lg:col-span-7">
          <Reveal>
            <p className="eyebrow">{about.eyebrow}</p>
            <h2 className="heading mt-5 max-w-2xl text-4xl sm:text-5xl">{about.title}</h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 max-w-xl space-y-5 text-ink-soft">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
          <Reveal delay={0.15}>
            <Link href="/about" className="mt-8 inline-flex items-center gap-1 border-b border-ink/30 pb-1 text-sm hover:border-sage-deep">
              Read my story <ArrowUpRight size={14} aria-hidden />
            </Link>
          </Reveal>
          <Reveal delay={0.2}>
            <dl className="mt-12 grid gap-8 border-t border-sand-line pt-8 sm:grid-cols-3">
              {about.facts.map((f) => (
                <div key={f.label}>
                  <dt className="font-serif text-4xl"><CountUp value={f.value} /></dt>
                  <dd className="mt-1 text-sm text-ink-soft">{f.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
