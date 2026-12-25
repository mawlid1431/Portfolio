import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/seo/site-metadata";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/dev/"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
