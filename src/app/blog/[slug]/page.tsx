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
      <article className="mx-auto max-w-3xl px-6 py-20">
        <div className="mb-8 flex flex-wrap gap-3 text-xs uppercase tracking-[0.16em] text-slate-400">
          <span>{post.category}</span>
          <span className="h-1 w-1 rounded-full bg-slate-400" />
          <span>{formatDate(post.date)}</span>
          <span className="h-1 w-1 rounded-full bg-slate-400" />
          <span>{post.author}</span>
        </div>

        <h1 className="text-4xl font-semibold tracking-tight text-slate-50 md:text-5xl">
          {post.title}
        </h1>

        <p className="mt-6 text-lg leading-8 text-slate-300">{post.excerpt}</p>

        <div className="mt-12 rounded-3xl border border-white/10 bg-white/[0.03] p-8 md:p-10">
          <Prose html={post.content} />
        </div>
      </article>
    );
  } catch {
    notFound();
  }
}
