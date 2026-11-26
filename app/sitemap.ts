import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: "https://awards.afrifoodnetwork.com", lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: "https://awards.afrifoodnetwork.com/nominees", lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: "https://awards.afrifoodnetwork.com/about", lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: "https://awards.afrifoodnetwork.com/2026-awards", lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: "https://awards.afrifoodnetwork.com/award-categories", lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: "https://awards.afrifoodnetwork.com/nominate", lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: "https://awards.afrifoodnetwork.com/2025-nominees", lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: "https://awards.afrifoodnetwork.com/winners", lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: "https://awards.afrifoodnetwork.com/winners/2025-winners", lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: "https://awards.afrifoodnetwork.com/governance", lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: "https://awards.afrifoodnetwork.com/partners", lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: "https://awards.afrifoodnetwork.com/press", lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: "https://awards.afrifoodnetwork.com/news/afia-2026-nominees-announced", lastModified: new Date("2026-11-27"), changeFrequency: "monthly", priority: 0.8 },
    { url: "https://awards.afrifoodnetwork.com/contact", lastModified: now, changeFrequency: "monthly", priority: 0.7 },
  ];
}
