import Link from "next/link";
import { siteConfig } from "@/content/site-content";

const navItems = [
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Insights" },
  { href: "/contact", label: "Contact" }
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0a0f1a]/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-950 text-sm font-bold text-sky-400">
            U
          </span>
          <div>
            <div className="text-sm font-semibold text-slate-50">
              {siteConfig.name}
            </div>
            <div className="text-xs text-slate-400">{siteConfig.owner}</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-slate-400 transition hover:text-slate-50"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/contact"
          className="rounded-full border border-sky-400/40 px-4 py-2 text-sm font-medium text-slate-50 transition hover:border-sky-400 hover:bg-sky-400/10"
        >
          Work With Me
        </Link>
      </div>
    </header>
  );
}
