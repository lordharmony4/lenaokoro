import { approach } from "@/data/content";
import { Reveal } from "./Reveal";

export function Approach() {
  return (
    <section id="approach" className="section-y bg-ink text-sand">
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <p className="eyebrow !text-clay">{approach.eyebrow}</p>
          <h2 className="heading mt-5 text-4xl sm:text-5xl">{approach.title}</h2>
        </Reveal>

        <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-10">
          {approach.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.1}>
              <div className="border-t border-sand/20 pt-6">
                <h3 className="font-serif text-3xl italic text-clay">{item.title}</h3>
                <p className="mt-4 text-sand/70">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
