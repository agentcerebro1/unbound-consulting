import Link from "next/link";
import Image from "next/image";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#D9E2F0] bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center">
          <Image
            src="/brand/logo.png"
            alt="Unbound Consulting LLC"
            width={280}
            height={80}
            className="h-16 w-auto object-contain md:h-[72px]"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link href="/services" className="text-sm font-medium text-slate-600 transition hover:text-[#1F2A78]">
            Services
          </Link>
          <Link href="/about" className="text-sm font-medium text-slate-600 transition hover:text-[#1F2A78]">
            About
          </Link>
          <Link href="/blog" className="text-sm font-medium text-slate-600 transition hover:text-[#1F2A78]">
            Blog & Testimonials
          </Link>
          <Link href="/contact" className="text-sm font-medium text-slate-600 transition hover:text-[#1F2A78]">
            Contact
          </Link>
        </nav>

        <Link
          href="/contact"
          className="rounded-full bg-[#1F2A78] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#173A70]"
        >
          Work With Me
        </Link>
      </div>
    </header>
  );
}
