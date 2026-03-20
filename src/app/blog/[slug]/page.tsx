import { notFound } from "next/navigation";
import { getAllPostSlugs, getPostBySlug } from "@/lib/blog";
import { formatDate } from "@/lib/utils";
import { Prose } from "@/components/prose";

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params;

  try {
    const post = getPostBySlug(slug);

    return {
      title: `${post.title} | Unbound Consulting LLC`,
      description: post.excerpt
    };
  } catch {
    return {
      title: "Post Not Found | Unbound Consulting LLC"
    };
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;

  try {
    const post = getPostBySlug(slug);

    return (
      <div className="bg-[#F4F7FC]">
        <article className="mx-auto max-w-3xl px-6 py-20">
          <div className="mb-8 flex flex-wrap gap-3 text-xs uppercase tracking-[0.16em] text-slate-500">
            <span>{post.category}</span>
            <span className="h-1 w-1 rounded-full bg-slate-400" />
            <span>{formatDate(post.date)}</span>
            <span className="h-1 w-1 rounded-full bg-slate-400" />
            <span>{post.author}</span>
          </div>

          <h1 className="text-4xl font-semibold tracking-tight text-[#111827] md:text-5xl">
            {post.title}
          </h1>

          <p className="mt-6 text-lg leading-8 text-slate-600">{post.excerpt}</p>

          <div className="mt-12 rounded-3xl border border-[#D9E2F0] bg-white p-8 shadow-[0_12px_30px_rgba(31,42,120,0.05)] md:p-10">
            <Prose html={post.content} />
          </div>
        </article>
      </div>
    );
  } catch {
    notFound();
  }
}
