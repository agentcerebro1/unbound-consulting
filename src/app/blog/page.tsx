import { SectionHeading } from "@/components/section-heading";
import { ContentHubClient } from "@/components/content-hub-client";
import { getAllPosts } from "@/lib/blog";

export const metadata = {
  title: "Blog and Testimonials | Unbound Consulting LLC",
  description:
    "Articles, testimonials, and news on cloud, delivery execution, leadership, QA, and DevOps"
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <div className="bg-[#EEF4FF]">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <SectionHeading
          eyebrow="Blog and testimonials"
          title="Useful thinking, client proof, and recent updates"
          description="Explore thought leadership, client feedback, and recent updates using search, content type, and date filters"
        />

        <ContentHubClient items={posts} />
      </div>
    </div>
  );
}
