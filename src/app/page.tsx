import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { InsightCard } from "@/components/insight-card";
import { HighlightStrip } from "@/components/highlight-strip";
import { getLatestPosts } from "@/lib/blog";
import { homeContent } from "@/content/site-content";

export default function HomePage() {
  const latestPosts = getLatestPosts(3);

  return (
    <div>
      <section className="border-b border-[#D9E2F0] bg-[radial-gradient(circle_at_top,rgba(31,42,120,0.08),transparent_34%),linear-gradient(to_bottom,#ffffff,#f4f7fc)]">
        <div className="mx-auto max-w-6xl px-6 pb-18 pt-20 md:pb-24 md:pt-28">
          <div className="max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1F2A78]">
              {homeContent.hero.eyebrow}
            </p>
            <h1 className="mt-6 text-5xl font-semibold tracking-tight text-[#111827] md:text-7xl">
              {homeContent.hero.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 md:text-xl">
              {homeContent.hero.description}
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href={homeContent.hero.primaryCta.href}
                className="rounded-full bg-[#1F2A78] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#173A70]"
              >
                {homeContent.hero.primaryCta.label}
              </Link>
              <a
                href={homeContent.hero.secondaryCta.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-[#D9E2F0] bg-white px-6 py-3 text-sm font-medium text-slate-700 transition hover:border-[#1F2A78] hover:text-[#1F2A78]"
              >
                {homeContent.hero.secondaryCta.label}
              </a>
            </div>
          </div>

          <div className="mt-16">
            <HighlightStrip items={homeContent.credibility} />
          </div>
        </div>
      </section>

      <section className="bg-[#EEF4FF]">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <SectionHeading
            eyebrow="What I help fix"
            title="Services built for environments where execution matters"
            description="The work is practical, senior, and aimed at moving real delivery outcomes, not generating more ceremony"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {homeContent.services.map((service) => (
              <ServiceCard
                key={service.title}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <SectionHeading
            eyebrow="Why clients call"
            title="Authority comes from judgment, not volume"
            description="Clients usually reach out when work is stuck, trust is thin, or the organization needs someone who can see the whole system and help it move again"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {homeContent.highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#D9E2F0] bg-[#F8FBFF] p-6 shadow-[0_8px_24px_rgba(31,42,120,0.04)]"
              >
                <h3 className="text-lg font-semibold text-[#111827]">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#EEF4FF]">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="flex items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Blog and testimonials"
              title="Thought leadership grounded in delivery reality"
              description="Short, useful perspectives on cloud transformation, execution, quality, and leadership"
            />
            <Link href="/blog" className="hidden text-sm font-medium text-[#1F2A78] md:block">
              View all posts →
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {latestPosts.map((post) => (
              <InsightCard key={post.slug} post={post} />
            ))}
          </div>

          <div className="mt-8 md:hidden">
            <Link href="/blog" className="text-sm font-medium text-[#1F2A78]">
              View all posts →
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#F4F7FC]">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="rounded-3xl border border-[#D9E2F0] bg-white px-8 py-10 shadow-[0_12px_32px_rgba(31,42,120,0.06)]">
            <h2 className="text-3xl font-semibold tracking-tight text-[#111827]">
              Need traction on something difficult?
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600">
              Start with a concise conversation. No pitch theater. Just context,
              pressure points, and what better execution would look like
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="rounded-full bg-[#1F2A78] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#173A70]"
              >
                Work With Me
              </Link>
              <a
                href="https://calendly.com"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-[#D9E2F0] px-6 py-3 text-sm font-medium text-slate-700 transition hover:border-[#1F2A78] hover:text-[#1F2A78]"
              >
                Schedule a Call
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
