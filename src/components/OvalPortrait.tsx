"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { site } from "@/data/content";

type OvalPortraitProps = { src: string; alt: string; priority?: boolean };

/** An oval portrait with a soft backdrop, a hairline echo and gentle scroll parallax. */
export function OvalPortrait({ src, alt, priority }: OvalPortraitProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const shift = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-7%", "7%"]);

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[19rem] sm:max-w-sm">
      <div aria-hidden className="absolute -inset-4 rounded-[50%] bg-sage-pale" />
      <div aria-hidden className="absolute inset-0 translate-x-5 translate-y-3 -rotate-6 rounded-[50%] border border-ink/25" />
      <motion.div
        className="relative aspect-[4/5] overflow-hidden rounded-[50%] bg-sand-deep"
        initial={reduce ? false : { opacity: 0, scale: 0.94 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div style={{ y: shift }} className="absolute -inset-[9%]">
          <Image src={src} alt={alt} fill priority={priority} sizes="(min-width: 640px) 384px, 304px" className="object-cover object-center" />
        </motion.div>
      </motion.div>
      <p className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-sand-line bg-sand px-4 py-2 text-xs text-ink-soft shadow-[0_12px_30px_-18px_rgba(31,28,25,0.5)]">
        {site.location}
      </p>
    </div>
  );
}
