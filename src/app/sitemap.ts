import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://kenoli-beauty-lounge.example/", lastModified: new Date() }];
}
