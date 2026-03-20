import { SectionHeading } from "@/components/section-heading";
import { aboutContent } from "@/content/site-content";

export const metadata = {
  title: "About | Unbound Consulting LLC",
  description:
    "About David Campodonico and Unbound Consulting LLC."
};

export default function AboutPage() {
  return (
    <div className="bg-[#F4F7FC]">
      <div className="mx-auto max-w-5xl px-6 py-20">
        <SectionHeading
          eyebrow="About"
          title="Trusted to lead difficult work without adding noise."
          description={aboutContent.intro}
        />

        <div className="mt-12 grid gap-10 md:grid-cols-[1.3fr_0.7fr]">
          <div className="space-y-6">
            {aboutContent.body.map((paragraph) => (
              <p key={paragraph} className="text-lg leading-9 text-slate-600">
                {paragraph}
              </p>
            ))}
          </div>

          <aside className="rounded-3xl border border-[#D9E2F0] bg-white p-6 shadow-[0_10px_30px_rgba(31,42,120,0.05)]">
            <h2 className="text-lg font-semibold text-[#111827]">What clients value</h2>
            <ul className="mt-4 space-y-4">
              {aboutContent.bullets.map((bullet) => (
                <li key={bullet} className="text-sm leading-8 text-slate-600">
                  {bullet}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </div>
  );
}
