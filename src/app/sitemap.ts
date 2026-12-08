import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { getAllProjects } from "@/lib/projects";
import { getAllSeoPageSlugs } from "@/lib/seo-pages";

/** Public indexable routes only — admin and thank-you stay out. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getAllProjects();
  const latestProject = projects[0];
  const now = new Date();

  const homeLastMod = latestProject
    ? new Date(latestProject.updatedAt || latestProject.createdAt)
    : now;

  const projectEntries: MetadataRoute.Sitemap = projects.map((project) => ({
    url: absoluteUrl(`/projects/${project.slug}`),
    lastModified: new Date(project.updatedAt || project.createdAt),
    changeFrequency: "monthly",
    priority: project.featured ? 0.9 : 0.8,
  }));

  const serviceEntries: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/services"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    ...getAllSeoPageSlugs().map((slug) => ({
      url: absoluteUrl(`/services/${slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.92,
    })),
  ];

  return [
    {
      url: absoluteUrl("/"),
      lastModified: homeLastMod,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...serviceEntries,
    {
      url: absoluteUrl("/resources/website-seo-checklist"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...projectEntries,
  ];
}
