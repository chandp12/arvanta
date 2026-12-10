import type { Metadata } from "next";
import { SITE } from "./site";

export function buildMeta(opts: {
  path: string; // contoh: "/sewa-forklift"
  title: string;
  description: string;
  image?: string; // path di /assets
  keywords?: string[];
  type?: "website" | "article";
}): Metadata {
  const url = `${SITE.url}${opts.path === "/" ? "" : opts.path}`;
  const img = opts.image ?? "/assets/beranda/gambar1.jpg";
  return {
    title: opts.title,
    description: opts.description,
    keywords: opts.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url,
      siteName: SITE.name,
      locale: "id_ID",
      type: opts.type ?? "website",
      images: [{ url: `${SITE.url}${img}`, width: 1600, height: 900, alt: opts.title }],
    },
    twitter: { card: "summary_large_image", title: opts.title, description: opts.description, images: [`${SITE.url}${img}`] },
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE.url}${it.path === "/" ? "" : it.path}`,
    })),
  };
}
