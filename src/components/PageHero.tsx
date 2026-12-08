import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

const tones = {
  blush: { bg: "bg-blush text-ink", muted: "text-ink/70", eyebrow: "text-clay-dark" },
  sage: { bg: "bg-sage-pale text-ink", muted: "text-ink/70", eyebrow: "text-sage-deep" },
  ink: { bg: "bg-ink text-sand", muted: "text-sand/70", eyebrow: "text-clay" },
  moss: { bg: "bg-sage-mid text-ink", muted: "text-ink/70", eyebrow: "text-sage-deep" },
  forest: { bg: "bg-sage-deep text-sand", muted: "text-sand/75", eyebrow: "text-blush" },
} as const;

export type Tone = keyof typeof tones;

type PageHeroProps = {
  eyebrow: string;
  title: string;
  lead?: string;
  tone?: Tone;
  crumbs?: { label: string; href?: string }[];
  children?: ReactNode;
};

export function PageHero({ eyebrow, title, lead, tone = "blush", crumbs = [], children }: PageHeroProps) {
  const t = tones[tone];
  return (
    <section className={`relative overflow-hidden pb-16 pt-36 sm:pt-44 lg:pb-24 ${t.bg}`}>
      <div aria-hidden className="pointer-events-none absolute -right-32 top-16 h-[30rem] w-[30rem] rounded-full border border-current opacity-10" />
      <div aria-hidden className="pointer-events-none absolute -right-8 top-40 h-80 w-56 rounded-[50%] border border-current opacity-10" />
      <div className="container-page relative">
        <Reveal>
          <nav aria-label="Breadcrumb" className={`mb-8 flex flex-wrap gap-2 text-sm ${t.muted}`}>
            <Link href="/" className="hover:opacity-70">Home</Link>
            {crumbs.map((c) => (
              <span key={c.label} className="flex gap-2">
                <span aria-hidden>/</span>
                {c.href ? <Link href={c.href} className="hover:opacity-70">{c.label}</Link> : <span>{c.label}</span>}
              </span>
            ))}
          </nav>
          <p className={`text-xs font-medium uppercase tracking-eyebrow ${t.eyebrow}`}>{eyebrow}</p>
          <h1 className="heading mt-5 max-w-4xl text-5xl sm:text-6xl lg:text-7xl">{title}</h1>
          {lead && <p className={`mt-8 max-w-2xl text-lg ${t.muted}`}>{lead}</p>}
          {children}
        </Reveal>
      </div>
    </section>
  );
}
