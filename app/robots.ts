import type { MetadataRoute } from "next";
import { site } from "@/data/site";

// Required for `output: "export"` — generate this file at build time.
export const dynamic = "force-static";

/** Generated at build time into /robots.txt. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
