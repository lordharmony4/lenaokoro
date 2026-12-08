import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/content";
import { Reveal } from "./Reveal";

export function Services() {
  return (
    <section className="section-y bg-sage-pale">
      <div className="container-page">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow !text-sage-deep">{services.eyebrow}</p>
            <h2 className="heading mt-5 text-4xl sm:text-5xl">{services.title}</h2>
          </div>
          <Link href="/work" className="inline-flex items-center gap-1 border-b border-ink/30 pb-1 text-sm hover:border-sage-deep">
            Explore all work <ArrowUpRight size={14} aria-hidden />
          </Link>
        </Reveal>

        <div className="mt-14">
          {services.items.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.08}>
              <Link
                href={`/work/${s.slug}`}
                className="group grid items-center gap-3 border-t border-ink/25 py-8 transition-[padding] duration-300 hover:pl-3 sm:grid-cols-[3rem_1.2fr_1.4fr_auto] sm:gap-8"
              >
                <span className="font-serif text-lg text-sage-deep">0{i + 1}</span>
                <h3 className="heading text-3xl transition-colors group-hover:text-sage-deep sm:text-4xl">{s.title}</h3>
                <p className="max-w-md text-ink-soft">{s.description}</p>
                <span className="flex items-center gap-4 sm:justify-end">
                  <span className="font-serif text-2xl">{s.price}</span>
                  <ArrowUpRight size={22} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden />
                </span>
              </Link>
            </Reveal>
          ))}
          <div className="border-t border-ink/25" />
        </div>
      </div>
    </section>
  );
}
