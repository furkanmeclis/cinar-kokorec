import type { MetadataRoute } from "next";
import { itemPath } from "@/lib/menu";
import { BRANCH_IDS, abs, branchMenu } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes: {
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    image?: string;
  }[] = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" },
    { path: "/menu", priority: 0.9, changeFrequency: "weekly" },
    { path: "/menu/duacinari", priority: 0.9, changeFrequency: "weekly" },
    { path: "/menu/ozluce", priority: 0.9, changeFrequency: "weekly" },
    { path: "/iletisim", priority: 0.7, changeFrequency: "monthly" },
    { path: "/hakkimizda", priority: 0.6, changeFrequency: "monthly" },
    { path: "/galeri", priority: 0.6, changeFrequency: "monthly" },
    ...BRANCH_IDS.flatMap((id) =>
      branchMenu(id).items.map((i) => ({
        path: itemPath(id, i.slug),
        priority: i.category === "icecekler" ? 0.4 : 0.8,
        changeFrequency: "weekly" as const,
        image: i.image,
      }))
    ),
  ];

  return routes.map((r) => ({
    url: abs(r.path),
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
    ...(r.image ? { images: [abs(r.image)] } : {}),
  }));
}
