import type { MetadataRoute } from "next";
import { solutions } from "@/data/solutions";
export const dynamic = "force-static";
const origin = "https://amsolutions.my";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/contact", ...solutions.map((s) => `/solutions/${s.slug}`)].map((path) => ({
    url: `${origin}${path === "/" ? "" : `${path}/`}`, lastModified: new Date(), changeFrequency: "monthly", priority: path === "/" ? 1 : path === "/contact" ? 0.8 : 0.7,
  }));
}
