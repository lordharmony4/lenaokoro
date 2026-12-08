"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { testimonials } from "@/data/content";

const INTERVAL = 7000;

export function TestimonialSlider() {
  const items = testimonials.items;
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((step: number) => setIndex((i) => (i + step + items.length) % items.length), [items.length]);

  useEffect(() => {
    if (paused || reduce) return;
    const t = setTimeout(() => go(1), INTERVAL);
    return () => clearTimeout(t);
  }, [index, paused, reduce, go]);

  const t = items[index];
  const btn = "grid h-12 w-12 place-items-center rounded-full border border-sand/30 transition-colors hover:bg-sand hover:text-ink";

  return (
    <section
      className="section-y bg-ink text-sand"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="container-page">
        <p className="eyebrow !text-clay">{testimonials.eyebrow}</p>
        <div className="mt-10 min-h-[22rem] sm:min-h-[19rem]" aria-live={paused ? "polite" : "off"}>
          <AnimatePresence mode="wait">
            <motion.figure
              key={index}
              initial={reduce ? false : { opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduce ? undefined : { opacity: 0, x: -40 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <blockquote className="max-w-4xl font-serif text-3xl leading-snug sm:text-5xl sm:leading-[1.15]">{t.quote}</blockquote>
              <figcaption className="mt-8 text-sm">
                <span className="font-medium">{t.name}</span>
                <span className="text-sand/60">, {t.role}</span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex items-center justify-between gap-8">
          <div className="flex flex-1 gap-2" role="tablist" aria-label="Choose testimonial">
            {items.map((item, i) => (
              <button
                key={item.name}
                role="tab"
                aria-selected={i === index}
                aria-label={`Show testimonial from ${item.name}`}
                onClick={() => setIndex(i)}
                className="group h-6 max-w-[7rem] flex-1"
              >
                <span className="relative block h-0.5 overflow-hidden bg-sand/20">
                  {i < index && <span className="absolute inset-0 bg-clay" />}
                  {i === index && (
                    <motion.span
                      key={`${index}-${paused}`}
                      className="absolute inset-0 origin-left bg-clay"
                      initial={{ scaleX: paused || reduce ? 1 : 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: paused || reduce ? 0 : INTERVAL / 1000, ease: "linear" }}
                    />
                  )}
                </span>
              </button>
            ))}
          </div>
          <div className="flex gap-3">
            <button type="button" className={btn} onClick={() => go(-1)} aria-label="Previous testimonial"><ArrowLeft size={18} /></button>
            <button type="button" className={btn} onClick={() => go(1)} aria-label="Next testimonial"><ArrowRight size={18} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
