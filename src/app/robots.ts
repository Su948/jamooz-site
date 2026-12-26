import type { MetadataRoute } from "next";
import { companyFacts } from "@/lib/company";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "OAI-SearchBot",
          "GPTBot",
          "Google-Extended",
          "PerplexityBot",
        ],
        allow: "/",
        disallow: "/api/",
      },
      {
        userAgent: "*",
        allow: "/",
        disallow: "/api/",
      },
    ],
    sitemap: `${companyFacts.website}/sitemap.xml`,
    host: companyFacts.website,
  };
}
