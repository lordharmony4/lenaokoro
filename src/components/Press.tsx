import { press } from "@/data/content";
import { Marquee } from "./Marquee";

export function Press() {
  return (
    <section aria-label={press.label} className="border-y border-sand-line py-8">
      <p className="mb-5 text-center text-xs uppercase tracking-eyebrow text-ink-soft">{press.label}</p>
      <Marquee speed={32} className="font-serif text-2xl italic text-ink/60 sm:text-3xl">
        {press.names.map((n) => (
          <span key={n} className="whitespace-nowrap">{n}</span>
        ))}
      </Marquee>
    </section>
  );
}
