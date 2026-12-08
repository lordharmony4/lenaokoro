"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { services, site } from "@/data/content";
import { whatsappLink } from "@/lib/whatsapp";

const field =
  "mt-2 w-full border-0 border-b border-ink/40 bg-transparent px-0 py-3 text-lg transition-colors placeholder:text-ink-soft/60 focus:border-clay focus:outline-none focus:ring-0";
const label = "block text-xs font-medium uppercase tracking-eyebrow text-ink-soft";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    if (!site.forms.endpoint) {
      const text = `Hello Lena, I am ${data.name} (${data.email}). I am interested in: ${data.interest}.\n\n${data.message}`;
      window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
      setStatus("sent");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(site.forms.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, form: "contact" }),
      });
      if (!res.ok) throw new Error("Request failed");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <label className={label}>
          Name
          <input name="name" required autoComplete="name" className={field} placeholder="Your full name" />
        </label>
        <label className={label}>
          Email
          <input name="email" type="email" required autoComplete="email" className={field} placeholder="you@example.com" />
        </label>
      </div>
      <label className={label}>
        I am interested in
        <select name="interest" className={`${field} cursor-pointer`}>
          {services.items.map((s) => (
            <option key={s.slug}>{s.title}</option>
          ))}
          <option>Something else</option>
        </select>
      </label>
      <label className={label}>
        Tell me a little about where you are
        <textarea name="message" required rows={4} className={`${field} resize-y`} placeholder="What would you like to change?" />
      </label>
      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex items-center gap-2.5 rounded-full bg-ink px-8 py-4 text-sand transition-colors hover:bg-clay-dark disabled:opacity-60"
      >
        {status === "sending" ? "Sending" : "Send message"} <ArrowRight size={18} aria-hidden />
      </button>
      <p role="status" aria-live="polite" className="min-h-[1.5rem] text-sm text-ink-soft">
        {status === "sent" && "Thank you. I will reply personally within one working day."}
        {status === "error" && "Something went wrong. Please message me on WhatsApp or email instead."}
      </p>
    </form>
  );
}
