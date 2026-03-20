import Link from "next/link";
import type { BlogPost } from "@/types/blog";
import { formatDate } from "@/lib/utils";

interface InsightCardProps {
  post: BlogPost;
}

export function InsightCard({ post }: InsightCardProps) {
  return (
    <article className="rounded-2xl border border-[#D9E2F0] bg-white p-6 shadow-[0_8px_24px_rgba(31,42,120,0.05)] transition hover:border-[#1F2A78]/30 hover:shadow-[0_14px_32px_rgba(31,42,120,0.10)]">
      <div className="mb-4 flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.16em] text-slate-500">
        <span>{post.category}</span>
        <span className="h-1 w-1 rounded-full bg-slate-400" />
        <span>{formatDate(post.date)}</span>
      </div>
      <h3 className="text-xl font-semibold tracking-tight text-[#111827]">
        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
      </h3>
      <p className="mt-3 text-sm leading-8 text-slate-600">{post.excerpt}</p>
      <Link
        href={`/blog/${post.slug}`}
        className="mt-5 inline-flex text-sm font-medium text-[#1F2A78] hover:text-[#173A70]"
      >
        Read insight →
      </Link>
    </article>
  );
}
