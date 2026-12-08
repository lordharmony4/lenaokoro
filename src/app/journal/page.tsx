import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { JournalCard } from "@/components/JournalCard";
import { Reveal } from "@/components/Reveal";
import { Newsletter } from "@/components/Newsletter";
import { journal } from "@/data/content";

export const metadata: Metadata = { title: journal.title, description: journal.lead };

export default function JournalPage() {
  const [featured, ...rest] = journal.posts;
  return (
    <>
      <PageHero tone="ink" eyebrow="Journal" title="Essays on saying what you mean." lead={journal.lead} crumbs={[{ label: "Journal" }]} />
      <section className="section-y">
        <div className="container-page">
          <Reveal>
            <JournalCard post={featured} large />
          </Reveal>
          <div className="mt-20 grid gap-x-10 gap-y-16 border-t border-sand-line pt-16 sm:grid-cols-2 lg:grid-cols-2">
            {rest.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 2) * 0.1}>
                <JournalCard post={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <Newsletter />
    </>
  );
}
