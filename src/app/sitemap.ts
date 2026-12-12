import type { MetadataRoute } from "next";
import { workProjects } from "@/data/work";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL, priority: 1 }, ...workProjects.map(project => ({
    url: `${SITE_URL}/work/${project.slug}`, priority: 0.8,
  }))];
}

