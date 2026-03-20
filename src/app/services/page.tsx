import { SectionHeading } from "@/components/section-heading";

const services = [
  {
    title: "Cloud & Platform Engineering",
    problem:
      "Cloud programs often start with urgency and end with sprawl. Tooling grows faster than standards. Teams inherit brittle environments, unclear ownership, and delivery friction that gets disguised as technical complexity.",
    solution:
      "I help simplify the path forward: platform decisions grounded in delivery needs, cleaner execution boundaries, and pragmatic engineering direction that reduces drag instead of adding another abstraction layer.",
    outcome:
      "Teams spend less time fighting environments, releases become more predictable, and cloud investment starts producing operational leverage instead of rework."
  },
  {
    title: "Program / Delivery Leadership",
    problem:
      "Large initiatives rarely fail because no one is working. They fail because priorities compete, decisions stall, risks stay vague, and leadership sees status without getting truth.",
    solution:
      "I step in to create clarity: sharper plans, explicit ownership, better escalation paths, and disciplined delivery rhythms that expose issues early and keep the work moving.",
    outcome:
      "Stakeholders regain confidence, teams know what matters now, and programs move from managed ambiguity to visible execution."
  },
  {
    title: "QA & Automation Strategy",
    problem:
      "Quality is too often treated as a final gate or a test team problem. That leads to late surprises, weak signal, and teams that confuse test volume with confidence.",
    solution:
      "I help organizations define quality as an operating discipline: stronger test strategy, better automation boundaries, clearer release criteria, and tighter collaboration between engineering, QA, and product.",
    outcome:
      "Fewer preventable defects escape late, delivery confidence improves, and teams build quality into the system instead of trying to inspect it in at the end."
  },
  {
    title: "DevOps Transformation",
    problem:
      "DevOps efforts can become performative fast. More dashboards, more ceremonies, more language about velocity — while developers still wait too long to ship and operators still carry the risk.",
    solution:
      "I focus on the practical mechanics of flow: deployment process, release discipline, handoff reduction, automation priorities, and team habits that improve speed without weakening control.",
    outcome:
      "You get shorter feedback loops, more reliable releases, and a delivery system that supports engineering work instead of slowing it down."
  }
];

export const metadata = {
  title: "Services | Unbound Consulting LLC",
  description:
    "Consulting services across cloud engineering, program leadership, QA strategy, and DevOps transformation."
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <SectionHeading
        eyebrow="Services"
        title="Senior consulting support for cloud, delivery, quality, and execution."
        description="Each engagement is designed to solve a real operating problem, not just generate recommendations."
      />

      <div className="mt-14 space-y-8">
        {services.map((service) => (
          <section
            key={service.title}
            className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 md:p-10"
          >
            <h2 className="text-2xl font-semibold tracking-tight text-slate-50 md:text-3xl">
              {service.title}
            </h2>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-sky-400">
                  Problem
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  {service.problem}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-sky-400">
                  Solution
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  {service.solution}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-sky-400">
                  Outcome
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  {service.outcome}
                </p>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
