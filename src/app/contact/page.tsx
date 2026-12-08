import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { Faq } from "@/components/Faq";
import { Reveal } from "@/components/Reveal";
import { contact, site } from "@/data/content";
import { whatsappLink } from "@/lib/whatsapp";

export const metadata: Metadata = { title: "Contact", description: contact.text };

export default function ContactPage() {
  return (
    <>
      <PageHero tone="forest" eyebrow={contact.eyebrow} title={contact.title} lead={contact.text} crumbs={[{ label: "Contact" }]} />
      <section className="section-y">
        <div className="container-page grid gap-16 lg:grid-cols-12 lg:gap-24">
          <Reveal className="lg:col-span-7">
            <ContactForm />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <ul className="space-y-8">
              <li className="flex gap-4">
                <MessageCircle size={20} className="mt-1 text-clay" aria-hidden />
                <div>
                  <p className="text-xs uppercase tracking-eyebrow text-ink-soft">WhatsApp</p>
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="font-serif text-2xl hover:text-clay-dark">{site.whatsapp.display}</a>
                </div>
              </li>
              <li className="flex gap-4">
                <Mail size={20} className="mt-1 text-clay" aria-hidden />
                <div>
                  <p className="text-xs uppercase tracking-eyebrow text-ink-soft">Email</p>
                  <a href={`mailto:${site.email}`} className="font-serif text-2xl hover:text-clay-dark">{site.email}</a>
                </div>
              </li>
              <li className="flex gap-4">
                <MapPin size={20} className="mt-1 text-clay" aria-hidden />
                <div>
                  <p className="text-xs uppercase tracking-eyebrow text-ink-soft">Based in</p>
                  <p className="font-serif text-2xl">{site.location}</p>
                </div>
              </li>
              <li className="flex gap-4">
                <Clock size={20} className="mt-1 text-clay" aria-hidden />
                <div>
                  <p className="text-xs uppercase tracking-eyebrow text-ink-soft">Hours</p>
                  <p className="font-serif text-2xl">{site.hours}</p>
                </div>
              </li>
            </ul>
            <p className="mt-10 border-t border-sand-line pt-8 text-sm text-ink-soft">{contact.note}</p>
          </Reveal>
        </div>
      </section>
      <section className="section-y bg-blush/50">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-20">
          <h2 className="heading text-4xl sm:text-5xl lg:col-span-4">Common questions</h2>
          <div className="lg:col-span-8"><Faq /></div>
        </div>
      </section>
    </>
  );
}
