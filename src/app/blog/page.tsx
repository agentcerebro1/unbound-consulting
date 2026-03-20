import { SectionHeading } from "@/components/section-heading";
import { InsightCard } from "@/components/insight-card";
import { getAllPosts } from "@/lib/blog";

export const metadata = {
  title: "Insights | Unbound Consulting LLC",
  description:
    "Articles on AI, cloud, delivery execution, leadership, QA, and DevOps."
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <SectionHeading
        eyebrow="Insights"
        title="Useful thinking for leaders responsible for delivery."
        description="Focused perspectives on cloud, execution, leadership, and quality from the operator side of the table."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <InsightCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
