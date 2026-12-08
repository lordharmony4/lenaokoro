import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { OvalPortrait } from "@/components/OvalPortrait";
import { Reveal } from "@/components/Reveal";
import { Press } from "@/components/Press";
import { Approach } from "@/components/Approach";
import { TestimonialSlider } from "@/components/TestimonialSlider";
import { PhotoStrip } from "@/components/PhotoStrip";
import { CountUp } from "@/components/CountUp";
import { CtaBand } from "@/components/CtaBand";
import { about, aboutPage, images } from "@/data/content";

export const metadata: Metadata = { title: "About", description: aboutPage.lead };

export default function AboutPage() {
  return (
    <>
      <PageHero tone="blush" eyebrow="About" title={aboutPage.title} lead={aboutPage.lead} crumbs={[{ label: "About" }]} />

      <section className="section-y">
        <div className="container-page grid gap-16 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-28"><OvalPortrait src={images.portrait.src} alt={images.portrait.alt} /></div>
          </Reveal>
          <div className="space-y-6 text-lg text-ink-soft lg:col-span-7">
            {aboutPage.story.map((p, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <p className={i === 0 ? "font-serif text-2xl leading-snug text-ink sm:text-3xl" : ""}>{p}</p>
              </Reveal>
            ))}
            <Reveal>
              <dl className="grid gap-8 border-t border-sand-line pt-10 sm:grid-cols-3">
                {about.facts.map((f) => (
                  <div key={f.label}>
                    <dt className="font-serif text-4xl text-ink"><CountUp value={f.value} /></dt>
                    <dd className="mt-1 text-sm">{f.label}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-y bg-sage-pale">
        <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">Path</p>
            <h2 className="heading mt-5 text-4xl sm:text-5xl">How I got here</h2>
          </Reveal>
          <ol className="lg:col-span-8">
            {aboutPage.timeline.map((t) => (
              <Reveal key={t.year}>
                <li className="grid gap-2 border-t border-sand-line py-8 sm:grid-cols-[7rem_1fr] sm:gap-8">
                  <span className="font-serif text-2xl text-clay-dark">{t.year}</span>
                  <div>
                    <h3 className="font-serif text-2xl">{t.title}</h3>
                    <p className="mt-2 text-ink-soft">{t.text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">Credentials</p>
            <h2 className="heading mt-5 text-4xl">Training and standing</h2>
          </Reveal>
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {aboutPage.credentials.map((c) => (
              <li key={c} className="border-t border-sand-line py-5 font-serif text-xl">{c}</li>
            ))}
          </ul>
        </div>
      </section>

      <PhotoStrip />
      <Press />
      <Approach />
      <TestimonialSlider />
      <CtaBand tone="forest" />
    </>
  );
}
