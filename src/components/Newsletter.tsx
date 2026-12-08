"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { newsletter, site } from "@/data/content";

export function Newsletter() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const email = String(new FormData(form).get("email") ?? "");
    if (!site.forms.endpoint) {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Newsletter signup")}&body=${encodeURIComponent(`Please add ${email} to your letter.`)}`;
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(site.forms.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email, form: "newsletter" }),
      });
      if (!res.ok) throw new Error("Request failed");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="border-t border-sand-line bg-sand-deep/60 py-20 sm:py-24">
      <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="heading text-3xl sm:text-4xl">{newsletter.title}</h2>
          <p className="mt-4 max-w-md text-ink-soft">{newsletter.text}</p>
        </div>
        <form onSubmit={onSubmit}>
          <label htmlFor="nl-email" className="sr-only">Email address</label>
          <div className="flex border-b-2 border-ink">
            <input
              id="nl-email"
              name="email"
              type="email"
              required
              placeholder="Your email address"
              className="min-w-0 flex-1 bg-transparent py-4 text-lg placeholder:text-ink-soft/70 focus:outline-none"
            />
            <button type="submit" className="inline-flex items-center gap-2 px-2 text-sm font-medium transition-colors hover:text-clay-dark" disabled={status === "sending"}>
              Subscribe <ArrowRight size={16} aria-hidden />
            </button>
          </div>
          <p role="status" aria-live="polite" className="mt-3 min-h-[1.5rem] text-sm text-ink-soft">
            {status === "sent" && "Thank you. Please check your inbox to confirm."}
            {status === "error" && "Something went wrong. Please try again or email me directly."}
          </p>
        </form>
      </div>
    </section>
  );
}
