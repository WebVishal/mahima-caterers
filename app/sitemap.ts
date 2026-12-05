import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

const PUBLIC_ROUTES: {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}[] = [
  { path: "/", changeFrequency: "weekly", priority: 1.0 },
  { path: "/wedding-planner-jaipur", changeFrequency: "weekly", priority: 0.9 },
  { path: "/wedding-decoration", changeFrequency: "weekly", priority: 0.9 },
  { path: "/mandap-decoration", changeFrequency: "weekly", priority: 0.9 },
  { path: "/destination-weddings", changeFrequency: "weekly", priority: 0.85 },
  { path: "/haldi-decoration", changeFrequency: "monthly", priority: 0.8 },
  { path: "/mehndi-decoration", changeFrequency: "monthly", priority: 0.8 },
  { path: "/sangeet-decoration", changeFrequency: "monthly", priority: 0.8 },
  { path: "/gallery", changeFrequency: "weekly", priority: 0.8 },
  { path: "/about", changeFrequency: "monthly", priority: 0.75 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.75 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return PUBLIC_ROUTES.map((route) => ({
    url: absoluteUrl(route.path),
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
