export type BlogCategory = "AI & Cloud" | "Delivery & Execution" | "Leadership";
export type ContentType = "blog" | "testimonial" | "news";

export interface BlogFrontmatter {
  title: string;
  date: string;
  excerpt: string;
  category: BlogCategory;
  author: string;
  slug: string;
  contentType: ContentType;
  clientName?: string;
  clientTitle?: string;
  company?: string;
  source?: string;
  externalUrl?: string;
}

export interface BlogPost extends BlogFrontmatter {
  content: string;
}
