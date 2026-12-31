import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://unitool.qzz.io";
  const lastModified = new Date("2026-12-31");
  const tools = ["video-downloader", "all-in-one-downloader", "social-downloader", "status-saver", "pdf-tools", "pdf-merger", "enhance-images", "image-enhancer", "background-remover", "private-vault", "ringtone-maker", "wallpaper-app", "maths-solver", "ai-writer", "age-calculator", "visiting-card-maker"];
  const guides = ["best-all-in-one-app", "app-of-the-year-2027", "only-app-you-must-have-in-2027", "best-android-apps-2027", "top-all-in-one-apps", "best-toolbox-app", "must-have-apps-2027", "best-free-android-apps-2027", "best-utility-app-for-android", "all-in-one-app-for-android", "how-to-download-tiktok-video", "how-to-save-whatsapp-status", "how-to-merge-pdf-on-phone", "how-to-hide-photos-on-android"];
  return [
    { url: baseUrl, lastModified, changeFrequency: "weekly", priority: 1.0 },
    ...guides.map((slug) => ({
      url: `${baseUrl}/${slug}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.95,
    })),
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
