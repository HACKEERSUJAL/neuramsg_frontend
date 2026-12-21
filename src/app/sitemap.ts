import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { solutions } from "@/data/solutions";
import { posts } from "@/data/blog";
import { industryList } from "@/data/industries";

export default function sitemap(): MetadataRoute.Sitemap {
  const updated = new Date("2026-12-21");
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: `${site.url}${path}`,
    lastModified: updated,
    changeFrequency,
    priority,
  });

  return [
    page("/", 1, "weekly"),
    page("/features", 0.9),
    ...solutions.map((s) => page(`/solutions/${s.slug}`, 0.9)),
    page("/industries", 0.8),
    ...industryList.map((i) => page(`/industries/${i.slug}`, 0.8)),
    page("/pricing", 0.8),
    page("/blog", 0.7, "weekly"),
    ...posts.map((p) => ({ ...page(`/blog/${p.slug}`, 0.7), lastModified: new Date(p.date) })),
    page("/about", 0.6),
    page("/contact", 0.6),
    page("/privacy", 0.3, "yearly"),
    page("/terms", 0.3, "yearly"),
    page("/refund-policy", 0.3, "yearly"),
    page("/data-deletion", 0.3, "yearly"),
  ];
}
