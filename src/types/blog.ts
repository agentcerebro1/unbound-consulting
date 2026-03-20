export type BlogCategory = "AI & Cloud" | "Delivery & Execution" | "Leadership";

export interface BlogFrontmatter {
  title: string;
  date: string;
  excerpt: string;
  category: BlogCategory;
  author: string;
  slug: string;
}

export interface BlogPost extends BlogFrontmatter {
  content: string;
}
