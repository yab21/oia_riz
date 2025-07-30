import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/seo/metadata";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = siteConfig.url;

  return {
    rules: [
      {
        userAgent: "Googlebot",
        allow: ["/"],
        disallow: [
          "/api/",
          "/admin/",
          "/_next/",
          "/private/",
          "*.json",
          "*.xml",
        ],
        crawlDelay: 1,
      },
      {
        userAgent: "Bingbot",
        allow: ["/"],
        disallow: ["/api/", "/admin/", "/_next/", "/private/"],
        crawlDelay: 2,
      },
      {
        userAgent: ["Applebot", "facebookexternalhit"],
        allow: ["/"],
        disallow: ["/api/", "/admin/", "/private/"],
      },
      {
        userAgent: "*",
        allow: ["/"],
        disallow: [
          "/api/",
          "/admin/",
          "/_next/static/",
          "/_next/image/",
          "/private/",
          "/temp/",
          "*.json",
          "*.xml",
          "/sitemap.xml",
          "/robots.txt",
        ],
        crawlDelay: 5,
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
