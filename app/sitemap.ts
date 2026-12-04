import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const paths = ["","features","solutions","clients","integrations","contact","demo","faq","clients/happy-morning","clients/gastroworld"];
  return paths.map((path) => ({
    url: `${siteUrl.replace(/\/$/, "")}/${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
