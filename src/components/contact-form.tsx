"use client";

import { FormEvent, useMemo, useState } from "react";
import { siteConfig } from "@/content/site-content";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(
      `Consulting inquiry from ${name || "Website visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    return `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  }, [name, email, message]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    window.location.href = mailtoHref;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8"
    >
      <div>
        <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-50">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-xl border border-white/10 bg-[#0a0f1a] px-4 py-3 text-slate-50 outline-none transition placeholder:text-slate-500 focus:border-sky-400"
          placeholder="Your name"
        />
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-50">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-xl border border-white/10 bg-[#0a0f1a] px-4 py-3 text-slate-50 outline-none transition placeholder:text-slate-500 focus:border-sky-400"
          placeholder="you@company.com"
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-50">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={7}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-xl border border-white/10 bg-[#0a0f1a] px-4 py-3 text-slate-50 outline-none transition placeholder:text-slate-500 focus:border-sky-400"
          placeholder="What are you trying to move forward?"
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          className="rounded-full bg-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-90"
        >
          Send Inquiry
        </button>
        <a
          href={`mailto:${siteConfig.email}`}
          className="rounded-full border border-white/10 px-5 py-3 text-sm font-medium text-slate-50 transition hover:border-sky-400/40 hover:bg-white/[0.03]"
        >
          Email Directly
        </a>
      </div>

      <p className="text-sm leading-6 text-slate-400">
        This form uses your default email client for a no-backend, low-maintenance
        setup. Future agents can swap this component for an API route or provider
        without changing the page structure.
      </p>
    </form>
  );
}
