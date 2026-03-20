import { SectionHeading } from "@/components/section-heading";
import { aboutContent } from "@/content/site-content";

export const metadata = {
  title: "About | Unbound Consulting LLC",
  description:
    "About David Campodonico and Unbound Consulting LLC."
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <SectionHeading
        eyebrow="About"
        title="Trusted to lead difficult work without adding noise."
        description={aboutContent.intro}
      />

      <div className="mt-12 grid gap-10 md:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-6">
          {aboutContent.body.map((paragraph) => (
            <p key={paragraph} className="text-lg leading-8 text-slate-300">
              {paragraph}
            </p>
          ))}
        </div>

        <aside className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
          <h2 className="text-lg font-semibold text-slate-50">What clients value</h2>
          <ul className="mt-4 space-y-4">
            {aboutContent.bullets.map((bullet) => (
              <li key={bullet} className="text-sm leading-7 text-slate-400">
                {bullet}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
