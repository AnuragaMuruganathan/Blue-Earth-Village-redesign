import type { MetadataRoute } from "next";
import { nav } from "@/content/site";
import { posts } from "@/content/posts";

const base = "https://www.blueearthvillage.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: base, priority: 1 },
    ...nav.map((n) => ({ url: `${base}${n.href}`, priority: 0.8 })),
    ...posts.map((p) => ({ url: `${base}/blog/${p.slug}`, lastModified: p.date, priority: 0.6 })),
  ];
}
