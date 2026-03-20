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
      className="space-y-5 rounded-3xl border border-[#D9E2F0] bg-white p-6 shadow-[0_10px_30px_rgba(31,42,120,0.06)] md:p-8"
    >
      <div>
        <label htmlFor="name" className="mb-2 block text-sm font-medium text-[#111827]">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-xl border border-[#D9E2F0] bg-[#F8FBFF] px-4 py-3 text-[#111827] outline-none transition placeholder:text-slate-400 focus:border-[#1F2A78]"
          placeholder="Your name"
        />
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium text-[#111827]">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-xl border border-[#D9E2F0] bg-[#F8FBFF] px-4 py-3 text-[#111827] outline-none transition placeholder:text-slate-400 focus:border-[#1F2A78]"
          placeholder="you@company.com"
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-[#111827]">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={7}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-xl border border-[#D9E2F0] bg-[#F8FBFF] px-4 py-3 text-[#111827] outline-none transition placeholder:text-slate-400 focus:border-[#1F2A78]"
          placeholder="What are you trying to move forward?"
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          className="rounded-full bg-[#1F2A78] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#173A70]"
        >
          Send Inquiry
        </button>
        <a
          href={`mailto:${siteConfig.email}`}
          className="rounded-full border border-[#D9E2F0] bg-white px-5 py-3 text-sm font-medium text-slate-700 transition hover:border-[#1F2A78] hover:text-[#1F2A78]"
        >
          Email Directly
        </a>
      </div>

      <p className="text-sm leading-7 text-slate-500">
        This form uses your default email client for a no-backend, low-maintenance
        setup. Future agents can swap this component for an API route or provider
        without changing the page structure.
      </p>
    </form>
  );
}
