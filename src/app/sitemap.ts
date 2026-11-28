import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${site.url}/`, lastModified: now, priority: 1 },
    { url: `${site.url}/work/`, lastModified: now, priority: 0.9 },
    { url: `${site.url}/about/`, lastModified: now, priority: 0.7 },
    { url: `${site.url}/contact/`, lastModified: now, priority: 0.7 },
    ...projects.map((p) => ({
      url: `${site.url}/work/${p.slug}/`,
      lastModified: now,
      priority: 0.8,
    })),
  ];
}
