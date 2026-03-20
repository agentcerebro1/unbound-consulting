import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#D9E2F0] bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 md:flex-row md:items-end md:justify-between">
        <div className="space-y-3">
          <p className="text-sm font-medium text-[#111827]">Unbound Consulting LLC</p>
          <p className="max-w-md text-sm leading-7 text-slate-600">
            Cloud transformation, program leadership, QA strategy, and DevOps
            enablement for organizations that need traction, not theater
          </p>
        </div>

        <div className="flex flex-wrap gap-6 text-sm text-slate-600">
          <Link href="/services" className="transition hover:text-[#1F2A78]">
            Services
          </Link>
          <Link href="/about" className="transition hover:text-[#1F2A78]">
            About
          </Link>
          <Link href="/blog" className="transition hover:text-[#1F2A78]">
            Blog & Testimonials
          </Link>
          <Link href="/contact" className="transition hover:text-[#1F2A78]">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
