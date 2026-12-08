import { Plus } from "lucide-react";
import { faqs } from "@/data/content";

export function Faq({ items = faqs }: { items?: readonly { q: string; a: string }[] }) {
  return (
    <div className="border-b border-sand-line">
      {items.map((f) => (
        <details key={f.q} className="group border-t border-sand-line">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-serif text-xl sm:text-2xl [&::-webkit-details-marker]:hidden">
            {f.q}
            <Plus size={20} className="shrink-0 text-clay transition-transform group-open:rotate-45" aria-hidden />
          </summary>
          <p className="max-w-2xl pb-6 text-ink-soft">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
