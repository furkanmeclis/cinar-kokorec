import type { MetadataRoute } from "next";
import { abs } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes: {
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  }[] = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" },
    { path: "/menu", priority: 0.9, changeFrequency: "weekly" },
    { path: "/menu/duacinari", priority: 0.9, changeFrequency: "weekly" },
    { path: "/menu/ozluce", priority: 0.9, changeFrequency: "weekly" },
    { path: "/iletisim", priority: 0.7, changeFrequency: "monthly" },
    { path: "/hakkimizda", priority: 0.6, changeFrequency: "monthly" },
    { path: "/galeri", priority: 0.6, changeFrequency: "monthly" },
  ];

  return routes.map((r) => ({
    url: abs(r.path),
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
