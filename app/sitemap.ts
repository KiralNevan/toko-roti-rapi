import type { MetadataRoute } from "next";

import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();

  const routes: Array<{
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  }> = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "/katalog", priority: 0.9, changeFrequency: "weekly" },
    { path: "/pesan-paket", priority: 0.9, changeFrequency: "monthly" },
    { path: "/galeri-acara", priority: 0.8, changeFrequency: "weekly" },
    { path: "/instansi", priority: 0.8, changeFrequency: "monthly" },
    { path: "/tentang", priority: 0.6, changeFrequency: "yearly" },
    { path: "/faq", priority: 0.6, changeFrequency: "monthly" },
    { path: "/kebijakan-privasi", priority: 0.3, changeFrequency: "yearly" },
  ];

  return routes.map((route) => ({
    url: `${base}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
