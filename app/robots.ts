import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";

export const dynamic = "force-static";
export const revalidate = 3600;

// Paths no crawler should fetch.
// A crawler obeys only the most specific group that names it and ignores the
// "*" group, so every named group below must repeat this list itself.
// /lp/ and /thank-you are deliberately NOT listed: those pages carry a noindex
// meta tag, and Google can only see that tag if it is allowed to crawl them.
const PRIVATE_PATHS = [
  "/admin/",
  "/dashboard/",
  "/api/",
  "/login",
  "/register",
  "/preview/",
  "/draft/",
];

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();

  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/"],
        disallow: PRIVATE_PATHS,
      },
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "PerplexityBot",
          "Claude-SearchBot",
        ],
        allow: ["/"],
        disallow: PRIVATE_PATHS,
      },
      {
        userAgent: ["GPTBot", "CCBot", "anthropic-ai", "ClaudeBot", "Bytespider"],
        disallow: ["/"],
      },
    ],
    host: siteUrl,
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
