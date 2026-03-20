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
      <section className="mx-auto max-w-6xl px-6 pb-16 pt-20 md:pb-24 md:pt-28">
        <div className="max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-400">
            {homeContent.hero.eyebrow}
          </p>
          <h1 className="mt-6 text-5xl font-semibold tracking-tight text-slate-50 md:text-7xl">
            {homeContent.hero.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400 md:text-xl">
            {homeContent.hero.description}
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href={homeContent.hero.primaryCta.href}
              className="rounded-full bg-sky-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-90"
            >
              {homeContent.hero.primaryCta.label}
            </Link>
            <a
              href={homeContent.hero.secondaryCta.href}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/10 px-6 py-3 text-sm font-medium text-slate-50 transition hover:border-sky-400/40 hover:bg-white/[0.03]"
            >
              {homeContent.hero.secondaryCta.label}
            </a>
          </div>
        </div>

        <div className="mt-16">
          <HighlightStrip items={homeContent.credibility} />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <SectionHeading
          eyebrow="What I help fix"
          title="Services built for environments where execution matters."
          description="The work is practical, senior, and aimed at moving real delivery outcomes — not generating more ceremony."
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
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <SectionHeading
          eyebrow="Why clients call"
          title="Authority comes from judgment, not volume."
          description="Clients usually reach out when work is stuck, trust is thin, or the organization needs someone who can see the whole system and help it move again."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {homeContent.highlights.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
            >
              <h3 className="text-lg font-semibold text-slate-50">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Latest insights"
            title="Thought leadership grounded in delivery reality."
            description="Short, useful perspectives on cloud transformation, execution, quality, and leadership."
          />
          <Link href="/blog" className="hidden text-sm font-medium text-sky-400 md:block">
            View all insights →
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {latestPosts.map((post) => (
            <InsightCard key={post.slug} post={post} />
          ))}
        </div>

        <div className="mt-8 md:hidden">
          <Link href="/blog" className="text-sm font-medium text-sky-400">
            View all insights →
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="rounded-3xl border border-sky-400/20 bg-sky-400/10 px-8 py-10">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-50">
            Need traction on something difficult?
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
            Start with a concise conversation. No pitch theater. Just context,
            pressure points, and what better execution would look like.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="rounded-full bg-sky-400 px-6 py-3 text-sm font-semibold text-slate-950"
            >
              Work With Me
            </Link>
            <a
              href="https://calendly.com"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/10 px-6 py-3 text-sm font-medium text-slate-50"
            >
              Schedule a Call
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
