import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://eshin-dev.github.io";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const defaultSubpath = process.env.NODE_ENV === "production" ? "/renourish" : "";
const publicBasePath = basePath || defaultSubpath;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: `${siteUrl}${publicBasePath}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
