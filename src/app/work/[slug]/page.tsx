import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, Clock, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Faq } from "@/components/Faq";
import { CtaBand } from "@/components/CtaBand";
import { services } from "@/data/content";
import { whatsappLink } from "@/lib/whatsapp";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return services.items.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const s = services.items.find((x) => x.slug === params.slug);
  return s ? { title: s.title, description: s.description } : {};
}

export default function ServicePage({ params }: Props) {
  const service = services.items.find((s) => s.slug === params.slug);
  if (!service) notFound();
  const others = services.items.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageHero
        tone="sage"
        eyebrow="Work"
        title={service.title}
        lead={service.description}
        crumbs={[{ label: "Work", href: "/work" }, { label: service.title }]}
      >
        <p className="mt-8 inline-flex items-center gap-2 text-sm opacity-70">
          <Clock size={14} aria-hidden /> {service.duration}
        </p>
      </PageHero>

      <section className="section-y">
        <div className="container-page grid gap-16 lg:grid-cols-12 lg:gap-20">
          <div className="space-y-20 lg:col-span-7">
            <Reveal className="space-y-5 text-lg text-ink-soft">
              {service.long.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>

            <Reveal>
              <h2 className="heading text-3xl sm:text-4xl">Who it is for</h2>
              <ul className="mt-6">
                {service.forWho.map((f) => (
                  <li key={f} className="border-t border-sand-line py-4 font-serif text-xl">{f}</li>
                ))}
              </ul>
            </Reveal>

            <Reveal>
              <h2 className="heading text-3xl sm:text-4xl">How it works</h2>
              <ol className="mt-6">
                {service.process.map((p, i) => (
                  <li key={p.title} className="grid gap-2 border-t border-sand-line py-6 sm:grid-cols-[3rem_1fr]">
                    <span className="font-serif text-xl text-clay-dark">0{i + 1}</span>
                    <div>
                      <h3 className="font-serif text-2xl">{p.title}</h3>
                      <p className="mt-1 text-ink-soft">{p.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal>
              <h2 className="heading text-3xl sm:text-4xl">What you leave with</h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-3">
                {service.outcomes.map((o) => (
                  <li key={o} className="border-t-2 border-clay pt-4 text-ink-soft">{o}</li>
                ))}
              </ul>
            </Reveal>
          </div>

          <aside className="lg:col-span-5">
            <div className="bg-sage-pale p-8 sm:p-10 lg:sticky lg:top-28">
              <p className="text-xs uppercase tracking-eyebrow text-ink-soft">Investment</p>
              <p className="mt-2 font-serif text-5xl">{service.price}</p>
              <p className="mt-1 text-sm text-ink-soft">{service.duration}</p>
              <ul className="mt-8 space-y-3 border-t border-sand-line pt-8 text-sm">
                {service.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <Check size={16} className="mt-0.5 shrink-0 text-clay" aria-hidden />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href={whatsappLink(service.message)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-10 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-ink px-7 py-4 text-sand transition-colors hover:bg-clay-dark"
              >
                <MessageCircle size={18} aria-hidden /> Enquire on WhatsApp
              </a>
              <Link href="/contact" className="mt-4 block text-center text-sm text-ink-soft underline-offset-4 hover:underline">
                or send a message
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="section-y bg-blush/50">
        <div className="container-page">
          <h2 className="heading text-3xl sm:text-4xl">Other ways to work together</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            {others.map((o) => (
              <Link key={o.slug} href={`/work/${o.slug}`} className="group border-t border-ink pt-6">
                <h3 className="heading text-3xl transition-colors group-hover:text-clay-dark">{o.title}</h3>
                <p className="mt-3 max-w-md text-ink-soft">{o.description}</p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm">
                  Read more <ArrowUpRight size={14} aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-20">
          <h2 className="heading text-4xl sm:text-5xl lg:col-span-4">Common questions</h2>
          <div className="lg:col-span-8"><Faq /></div>
        </div>
      </section>
      <CtaBand tone="forest" />
    </>
  );
}
