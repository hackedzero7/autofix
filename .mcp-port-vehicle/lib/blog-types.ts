export interface BlogSection {
  type: 'heading2' | 'heading3' | 'paragraph' | 'callout' | 'list' | 'warning' | 'tip' | 'quote';
  id?: string;
  title?: string;
  text?: string;
  items?: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  updatedAt?: string;
  modifiedAt?: string;
  author: {
    name: string;
    role: string;
  };
  readingTime: string;
  keywords: string[];
  metaTitle?: string;
  seoTitle?: string;
  metaDescription?: string;
  seoDescription?: string;
  noIndex?: boolean;
  authorType?: "Person" | "Organization";
  sections?: BlogSection[];
  content?: string;
}

