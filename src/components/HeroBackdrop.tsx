"use client";

import { motion, useReducedMotion } from "framer-motion";

/** Two slow, soft colour fields behind the headline. Purely atmospheric. */
export function HeroBackdrop() {
  const reduce = useReducedMotion();
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <motion.div
        className="absolute -left-32 top-16 h-[30rem] w-[30rem] rounded-full bg-sage-pale blur-3xl"
        animate={reduce ? undefined : { x: [0, 70, 0], y: [0, 40, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-24 top-0 h-[34rem] w-[34rem] rounded-full bg-blush opacity-80 blur-3xl"
        animate={reduce ? undefined : { x: [0, -60, 0], y: [0, 70, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
