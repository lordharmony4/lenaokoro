import Link from "next/link";
import { nav, services, site } from "@/data/content";
import { whatsappLink } from "@/lib/whatsapp";

const h = "text-xs font-medium uppercase tracking-eyebrow text-sand/50";
const a = "text-sand/80 transition-colors hover:text-sand";

export function Footer() {
  return (
    <footer className="bg-ink text-sand">
      <div className="container-page grid gap-12 py-20 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-serif text-3xl">{site.name}</p>
          <p className="mt-4 max-w-sm text-sand/70">{site.description}</p>
        </div>
        <div className="lg:col-span-2">
          <p className={h}>Explore</p>
          <ul className="mt-5 space-y-3 text-sm">
            <li><Link href="/" className={a}>Home</Link></li>
            {nav.map((n) => (
              <li key={n.href}><Link href={n.href} className={a}>{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-2">
          <p className={h}>Work</p>
          <ul className="mt-5 space-y-3 text-sm">
            {services.items.map((s) => (
              <li key={s.slug}><Link href={`/work/${s.slug}`} className={a}>{s.title}</Link></li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-3">
          <p className={h}>Connect</p>
          <ul className="mt-5 space-y-3 text-sm">
            <li><a href={`mailto:${site.email}`} className={a}>{site.email}</a></li>
            <li><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={a}>WhatsApp {site.whatsapp.display}</a></li>
            {site.socials.map((s) => (
              <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer" className={a}>{s.label}</a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-sand/15">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-sand/50 sm:flex-row sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {site.name}. {site.location}.</p>
          <p>{site.hours}</p>
        </div>
      </div>
    </footer>
  );
}
