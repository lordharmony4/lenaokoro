import Link from "next/link";
import { ArrowDown, MessageCircle } from "lucide-react";
import { hero } from "@/data/content";
import { whatsappLink } from "@/lib/whatsapp";
import { HeroBackdrop } from "./HeroBackdrop";
import { HeroHeadline } from "./HeroHeadline";
import { Reveal } from "./Reveal";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <HeroBackdrop />
      <div className="container-page flex min-h-[92svh] flex-col justify-center pb-14 pt-36 sm:pt-40">
        <Reveal>
          <p className="eyebrow">{hero.eyebrow}</p>
        </Reveal>

        <HeroHeadline />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal delay={0.9} className="lg:col-span-6">
            <p className="max-w-xl text-lg text-ink-soft sm:text-xl">{hero.support}</p>
          </Reveal>
          <Reveal delay={1} className="flex flex-wrap items-center gap-x-8 gap-y-5 lg:col-span-6 lg:justify-end">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-ink px-7 py-4 text-sand transition-colors hover:bg-sage-deep"
            >
              <MessageCircle size={18} aria-hidden /> {hero.cta}
            </a>
            <Link href={hero.secondary.href} className="group inline-flex items-center gap-2 border-b border-ink/30 pb-1 text-sm transition-colors hover:border-sage-deep">
              {hero.secondary.label}
              <ArrowDown size={14} className="transition-transform group-hover:translate-y-0.5" aria-hidden />
            </Link>
          </Reveal>
        </div>

        <Reveal delay={1.2} className="mt-16 flex items-center justify-between border-t border-ink/10 pt-6 text-sm text-ink-soft">
          <p className="flex items-center gap-3">
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-70 motion-reduce:animate-none" />
              <span className="relative h-2 w-2 rounded-full bg-sage" />
            </span>
            {hero.caption}
          </p>
          <a href="#intro" className="hidden items-center gap-2 transition-colors hover:text-ink sm:inline-flex">
            Scroll <ArrowDown size={14} aria-hidden />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
