import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/data/products";
import { ARTICLES } from "@/data/articles";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const fixed = ["", "/produk", "/layanan", "/area-layanan", "/tentang-kami", "/artikel", "/kontak", "/faq", "/kebijakan-privasi", "/syarat-ketentuan"];
  return [
    ...fixed.map((p) => ({ url: `${SITE.url}${p}`, lastModified: now, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.8 })),
    ...PRODUCTS.map((p) => ({ url: `${SITE.url}/${p.slug}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.9 })),
    ...ARTICLES.map((a) => ({ url: `${SITE.url}/artikel/${a.slug}`, lastModified: new Date(a.date), changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
