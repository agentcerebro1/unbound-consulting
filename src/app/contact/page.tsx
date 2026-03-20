import { ContactForm } from "@/components/contact-form";
import { SectionHeading } from "@/components/section-heading";
import { contactContent, siteConfig } from "@/content/site-content";

export const metadata = {
  title: "Contact | Unbound Consulting LLC",
  description: "Start a consulting conversation with Unbound Consulting LLC."
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <SectionHeading
        eyebrow="Contact"
        title={contactContent.headline}
        description={contactContent.description}
      />

      <div className="mt-12 grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
        <ContactForm />

        <aside className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
          <h2 className="text-xl font-semibold text-slate-50">
            Best fit engagements
          </h2>
          <ul className="mt-5 space-y-4 text-sm leading-7 text-slate-400">
            <li>Cloud transformation efforts that need sharper execution</li>
            <li>Programs that have momentum issues, friction, or delivery risk</li>
            <li>QA and automation strategy work tied to real delivery goals</li>
            <li>DevOps improvement without process theater</li>
          </ul>

          <div className="mt-8 border-t border-white/10 pt-6">
            <p className="text-sm text-slate-400">Direct email</p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-2 inline-block text-base font-medium text-sky-400"
            >
              {siteConfig.email}
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
