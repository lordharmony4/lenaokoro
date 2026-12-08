import { images, journal } from "@/data/content";
import { Marquee } from "./Marquee";
import { Photo } from "./Photo";

const frames = [
  { src: images.workspace.src, alt: images.workspace.alt },
  ...journal.posts.slice(0, 4).map((p) => p.image),
  { src: images.session.src, alt: images.session.alt },
  { src: images.writing.src, alt: images.writing.alt },
];

/** A slowly drifting strip of photographs with alternating frame shapes. */
export function PhotoStrip() {
  return (
    <section aria-label="Photographs from the studio" className="overflow-hidden py-16 sm:py-24">
      <Marquee speed={60}>
        {frames.map((f, i) => (
          <Photo
            key={`${f.src}-${i}`}
            src={f.src}
            alt={f.alt}
            sizes="260px"
            className={`h-72 w-52 shrink-0 sm:h-96 sm:w-64 ${i % 2 === 0 ? "rounded-t-[999px]" : "rounded-sm sm:mt-12"}`}
          />
        ))}
      </Marquee>
    </section>
  );
}
