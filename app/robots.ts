import type { MetadataRoute } from "next";
import { isSiteOpen } from "@/lib/gate";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  if (isSiteOpen()) {
    return {
      rules: { userAgent: "*", allow: "/" },
      host: SITE_URL,
      sitemap: `${SITE_URL}/sitemap.xml`,
    };
  }
  return {
    rules: { userAgent: "*", disallow: "/" },
  };
}
