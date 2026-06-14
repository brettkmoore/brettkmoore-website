import type { MetadataRoute } from "next";
import { site } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || site.url;
  const routes: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/about", priority: 0.8 },
    { path: "/book", priority: 0.9 },
    { path: "/podcast", priority: 0.8 },
    { path: "/businesses", priority: 0.7 },
    { path: "/journal", priority: 0.6 },
    { path: "/contact", priority: 0.5 },
  ];

  return routes.map((r) => ({
    url: `${base}${r.path}`,
    changeFrequency: "weekly",
    priority: r.priority,
  }));
}
