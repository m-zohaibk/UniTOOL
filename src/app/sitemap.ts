import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://unitool.qzz.io";
  const lastModified = new Date("2026-12-18");
  const tools = ["video-downloader", "all-in-one-downloader", "social-downloader", "status-saver", "pdf-tools", "pdf-merger", "enhance-images", "image-enhancer", "background-remover", "private-vault", "ringtone-maker", "wallpaper-app", "maths-solver", "ai-writer", "age-calculator", "visiting-card-maker"];
  return [
    { url: baseUrl, lastModified, changeFrequency: "weekly", priority: 1.0 },
    ...tools.map((slug) => ({
      url: `${baseUrl}/tools/${slug}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    { url: `${baseUrl}/privacy`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/terms`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/account-deletion`, lastModified, changeFrequency: "monthly", priority: 0.5 },
  ];
}
