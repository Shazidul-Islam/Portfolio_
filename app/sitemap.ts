import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { projects } from "@/data/projects";

export const dynamic = "force-static"; // needed for static export

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  return [
    { url: `${base}/` },
    ...projects.map((p) => ({ url: `${base}/projects/${p.slug}/` })),
  ];
}
