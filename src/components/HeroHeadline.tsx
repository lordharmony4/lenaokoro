"use client";

import { motion, useReducedMotion } from "framer-motion";
import { hero } from "@/data/content";

/** Headline revealed word by word, each word rising from behind a mask. */
export function HeroHeadline() {
  const reduce = useReducedMotion();
  const words = [
    ...hero.lead.split(" ").map((w) => ({ w, em: false })),
    ...hero.emphasis.split(" ").map((w) => ({ w, em: true })),
  ];

  return (
    <h1
      aria-label={`${hero.lead} ${hero.emphasis}`}
      className="heading mt-8 max-w-6xl text-[3.1rem] leading-[1] sm:text-8xl lg:text-[7.25rem]"
    >
      {words.map(({ w, em }, i) => (
        <span key={i} aria-hidden className="mr-[0.22em] inline-block overflow-hidden pb-[0.14em] pr-[0.05em] align-bottom">
          <motion.span
            className={`inline-block ${em ? "font-normal italic text-sage-deep" : ""}`}
            initial={reduce ? false : { y: "115%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}
