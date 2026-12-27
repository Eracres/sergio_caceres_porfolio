import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/projects", "/about", "/contact", "/stack"].map(
    (path) => ({
      url: `${site.url}${path}`,
    })
  );

  const projectRoutes = projects.map((project) => ({
    url: `${site.url}/projects/${project.slug}`,
  }));

  return [...staticRoutes, ...projectRoutes];
}
