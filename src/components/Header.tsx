"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import { ChevronDown, Menu, MessageCircle, X } from "lucide-react";
import { nav, site } from "@/data/content";
import { whatsappLink } from "@/lib/whatsapp";

export function Header() {
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    setOpen(false);
    setExpanded(null);
  }, [pathname]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-sand-line bg-sand/90 backdrop-blur-md">
      <div className="container-page flex h-20 items-center justify-between">
        <Link href="/" className="font-serif text-2xl font-medium tracking-tight" aria-label={`${site.name}, home`}>
          {site.name}
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
          {nav.map((item) => (
            <div key={item.href} className="group relative">
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`inline-flex items-center gap-1 py-2 text-sm transition-colors hover:text-ink ${isActive(item.href) ? "text-ink" : "text-ink-soft"}`}
              >
                {item.label}
                {"children" in item && <ChevronDown size={14} aria-hidden className="transition-transform group-hover:rotate-180" />}
              </Link>
              {"children" in item && (
                <div className="invisible absolute left-1/2 top-full w-80 -translate-x-1/2 pt-3 opacity-0 transition-opacity duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <ul className="border border-sand-line bg-sand p-2 shadow-[0_20px_40px_-24px_rgba(31,28,25,0.35)]">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className="block px-4 py-3 transition-colors hover:bg-sand-deep">
                          <span className="block font-serif text-lg leading-snug">{c.label}</span>
                          <span className="mt-0.5 block text-xs text-ink-soft">{c.sub}</span>
                        </Link>
                      </li>
                    ))}
                    <li>
                      <Link href={item.href} className="block border-t border-sand-line px-4 py-3 text-sm text-clay-dark hover:bg-sand-deep">
                        View all {item.label.toLowerCase()}
                      </Link>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          ))}
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm text-sand transition-colors hover:bg-clay-dark"
          >
            <MessageCircle size={16} aria-hidden /> WhatsApp
          </a>
        </nav>

        <button
          type="button"
          className="-mr-2 p-2 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="container-page max-h-[calc(100dvh-5rem)] overflow-y-auto pb-8 lg:hidden">
          {nav.map((item) => {
            const isOpen = expanded === item.label;
            return (
              <div key={item.href} className="border-t border-sand-line">
                {"children" in item ? (
                  <>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setExpanded(isOpen ? null : item.label)}
                      className="flex w-full items-center justify-between py-5 font-serif text-2xl"
                    >
                      {item.label}
                      <ChevronDown size={20} aria-hidden className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden pl-4"
                        >
                          {item.children.map((c) => (
                            <li key={c.href}>
                              <Link href={c.href} className="block py-2.5 text-ink-soft">{c.label}</Link>
                            </li>
                          ))}
                          <li>
                            <Link href={item.href} className="block pb-5 pt-2 text-sm text-clay-dark">View all {item.label.toLowerCase()}</Link>
                          </li>
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <Link href={item.href} className="block py-5 font-serif text-2xl">{item.label}</Link>
                )}
              </div>
            );
          })}
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3.5 text-sand"
          >
            <MessageCircle size={18} aria-hidden /> Message on WhatsApp
          </a>
        </nav>
      )}

      <motion.div aria-hidden style={{ scaleX: scrollYProgress }} className="absolute -bottom-px left-0 h-0.5 w-full origin-left bg-clay" />
    </header>
  );
}
