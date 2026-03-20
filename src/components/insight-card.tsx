import Link from "next/link";
import type { BlogPost } from "@/types/blog";
import { formatDate } from "@/lib/utils";

interface InsightCardProps {
  post: BlogPost;
}

export function InsightCard({ post }: InsightCardProps) {
  return (
    <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-sky-400/40 hover:bg-white/[0.05]">
      <div className="mb-4 flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.16em] text-slate-400">
        <span>{post.category}</span>
        <span className="h-1 w-1 rounded-full bg-slate-400" />
        <span>{formatDate(post.date)}</span>
      </div>
      <h3 className="text-xl font-semibold tracking-tight text-slate-50">
        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
      </h3>
      <p className="mt-3 text-sm leading-7 text-slate-400">{post.excerpt}</p>
      <Link
        href={`/blog/${post.slug}`}
        className="mt-5 inline-flex text-sm font-medium text-sky-400 hover:text-white"
      >
        Read insight →
      </Link>
    </article>
  );
}
