import { ContactForm } from "@/components/contact-form";
import { SectionHeading } from "@/components/section-heading";
import { contactContent, siteConfig } from "@/content/site-content";

export const metadata = {
  title: "Contact | Unbound Consulting LLC",
  description: "Start a consulting conversation with Unbound Consulting LLC"
};

export default function ContactPage() {
  return (
    <div className="bg-[#EEF4FF]">
      <div className="mx-auto max-w-5xl px-6 py-20">
        <SectionHeading
          eyebrow="Contact"
          title={contactContent.headline}
          description={contactContent.description}
        />

        <div className="mt-12 grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
          <ContactForm />

          <aside className="rounded-3xl border border-[#D9E2F0] bg-white p-6 shadow-[0_10px_30px_rgba(31,42,120,0.05)] md:p-8">
            <h2 className="text-xl font-semibold text-[#111827]">
              Best fit engagements
            </h2>
            <ul className="mt-5 space-y-4 text-sm leading-8 text-slate-600">
              <li>Cloud transformation efforts that need sharper execution</li>
              <li>Programs that have momentum issues, friction, or delivery risk</li>
              <li>QA and automation strategy work tied to real delivery goals</li>
              <li>DevOps improvement without process theater</li>
            </ul>

            <div className="mt-8 border-t border-[#D9E2F0] pt-6">
              <p className="text-sm text-slate-500">Direct email</p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="mt-2 inline-block text-base font-medium text-[#1F2A78]"
              >
                {siteConfig.email}
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
