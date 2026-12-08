import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { journal } from "@/data/content";
import { JournalCard } from "./JournalCard";
import { Reveal } from "./Reveal";

export function JournalPreview() {
  return (
    <section className="section-y border-t border-sand-line">
      <div className="container-page">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow">Journal</p>
            <h2 className="heading mt-5 text-4xl sm:text-5xl">Recent writing</h2>
          </div>
          <Link href="/journal" className="inline-flex items-center gap-1 border-b border-ink/30 pb-1 text-sm hover:border-clay">
            All essays <ArrowUpRight size={14} aria-hidden />
          </Link>
        </Reveal>
        <div className="mt-14 grid gap-12 md:grid-cols-3">
          {journal.posts.slice(0, 3).map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.1}>
              <JournalCard post={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
