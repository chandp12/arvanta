export type ContentStatus = "draft" | "published" | "archived";

export type CmsArticle = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: Array<{ heading?: string; paragraphs?: string[]; bullets?: string[] }>;
  cover_image: string | null;
  seo_title: string | null;
  seo_description: string | null;
  keywords: string[];
  status: ContentStatus;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

export type CmsServiceLocation = {
  id: string;
  service_slug: string;
  service_name: string;
  city: string;
  province: string;
  slug: string;
  h1: string;
  intro: string;
  content: Array<{ heading?: string; paragraphs?: string[]; bullets?: string[] }>;
  service_details: Record<string, unknown>;
  faqs: Array<{ question: string; answer: string }>;
  cover_image: string | null;
  seo_title: string | null;
  seo_description: string | null;
  keywords: string[];
  is_verified_service_area: boolean;
  status: ContentStatus;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};
