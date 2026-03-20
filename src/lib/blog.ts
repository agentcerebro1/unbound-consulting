import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";
import type { BlogFrontmatter, BlogPost } from "@/types/blog";

const blogDirectory = path.join(process.cwd(), "content", "blog");

export function getAllPostSlugs(): string[] {
  return fs
    .readdirSync(blogDirectory)
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.replace(/\.md$/, ""));
}

export function getPostBySlug(slug: string): BlogPost {
  const fullPath = path.join(blogDirectory, `${slug}.md`);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  return {
    ...(data as BlogFrontmatter),
    content: marked.parse(content) as string
  };
}

export function getAllPosts(): BlogPost[] {
  const slugs = getAllPostSlugs();
  const posts = slugs.map(getPostBySlug);

  return posts.sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });
}

export function getLatestPosts(limit = 3): BlogPost[] {
  return getAllPosts()
    .filter((post) => post.contentType === "blog")
    .slice(0, limit);
}
