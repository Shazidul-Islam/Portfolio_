import type { MetadataRoute } from "next";
import { shippedProjects } from "@/data/projects";
import { site } from "@/data/site";

// Required for `output: "export"` — generate this file at build time.
export const dynamic = "force-static";

/** Generated at build time into /sitemap.xml. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: `${site.url}/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...shippedProjects.map((project) => ({
      url: `${site.url}/projects/${project.slug}/`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
  ];
}
