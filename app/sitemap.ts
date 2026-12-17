import type { MetadataRoute } from "next";
import { hrefFor, vehicles } from "@/lib/catalog";
import { isSiteOpen } from "@/lib/gate";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isSiteOpen()) {
    return [];
  }
  const now = new Date();
  const paths = ["", "/cars", "/bikes", "/credits", ...vehicles.map(hrefFor)];
  return paths.map((path) => ({
    url: path === "" ? SITE_URL : `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : path.split("/").length > 2 ? 0.7 : 0.8,
  }));
}
