import type { MetadataRoute } from "next";
import { getPublicProfiles } from "@/lib/data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3001";
  const profiles = await getPublicProfiles();

  const staticRoutes = [
    "",
    "/search",
    "/scan",
    "/how-it-works",
    "/pricing",
    "/about",
    "/register",
    "/dashboard",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const profileRoutes = profiles.map((p) => ({
    url: `${baseUrl}/p/${p.br_id}`,
    lastModified: new Date(p.created_at),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...profileRoutes];
}
