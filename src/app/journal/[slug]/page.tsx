import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { JournalCard } from "@/components/JournalCard";
import { Newsletter } from "@/components/Newsletter";
import { CtaBand } from "@/components/CtaBand";
import { formatDate, journal, site } from "@/data/content";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return journal.posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const p = journal.posts.find((x) => x.slug === params.slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.excerpt,
    openGraph: { type: "article", title: p.title, description: p.excerpt, publishedTime: p.date, images: [p.image.src] },
  };
}

export default function PostPage({ params }: Props) {
  const post = journal.posts.find((p) => p.slug === params.slug);
  if (!post) notFound();
  const related = journal.posts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <PageHero tone="blush" eyebrow={post.category} title={post.title} crumbs={[{ label: "Journal", href: "/journal" }, { label: post.category }]}>
        <p className="mt-8 text-sm opacity-70">
          By {site.name} <span className="mx-2">·</span> {formatDate(post.date)} <span className="mx-2">·</span> {post.readTime}
        </p>
      </PageHero>

      <article className="section-y">
        <div className="container-page">
          <Photo src={post.image.src} alt={post.image.alt} priority className="aspect-[16/8] w-full" sizes="(min-width: 1280px) 1180px, 100vw" />
          <div className="mx-auto mt-16 max-w-2xl space-y-6 text-lg leading-relaxed text-ink-soft">
            <p className="font-serif text-2xl leading-snug text-ink sm:text-3xl">{post.excerpt}</p>
            {post.sections.map((s, i) => (
              <section key={i} className="space-y-5">
                {"heading" in s && <h2 className="heading pt-6 text-3xl text-ink">{s.heading}</h2>}
                {s.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </section>
            ))}
            <div className="mt-12 flex items-center gap-4 border-t border-sand-line pt-8 text-sm">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-ink font-serif text-xl text-sand" aria-hidden>L</span>
              <p>
                <span className="block font-medium text-ink">{site.name}</span>
                {site.role}
              </p>
            </div>
            <Link href="/journal" className="inline-flex items-center gap-2 pt-4 text-sm text-ink hover:text-clay-dark">
              <ArrowLeft size={14} aria-hidden /> Back to the journal
            </Link>
          </div>
        </div>
      </article>

      <section className="border-t border-sand-line py-20 sm:py-24">
        <div className="container-page">
          <h2 className="heading text-3xl sm:text-4xl">Keep reading</h2>
          <div className="mt-10 grid gap-12 md:grid-cols-2">
            {related.map((p) => (
              <JournalCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>
      <Newsletter />
      <CtaBand tone="ink" />
    </>
  );
}
