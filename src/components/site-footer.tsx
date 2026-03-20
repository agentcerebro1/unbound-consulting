import Link from "next/link";
import { siteConfig } from "@/content/site-content";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <p className="text-sm font-medium text-slate-50">{siteConfig.name}</p>
          <p className="max-w-md text-sm text-slate-400">
            Cloud transformation, program leadership, QA strategy, and DevOps
            enablement for organizations that need traction, not theater.
          </p>
        </div>

        <div className="flex flex-wrap gap-5 text-sm text-slate-400">
          <Link href="/services" className="hover:text-slate-50">
            Services
          </Link>
          <Link href="/about" className="hover:text-slate-50">
            About
          </Link>
          <Link href="/blog" className="hover:text-slate-50">
            Insights
          </Link>
          <Link href="/contact" className="hover:text-slate-50">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
