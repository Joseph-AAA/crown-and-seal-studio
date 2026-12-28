import type { MetadataRoute } from "next";
import { studio } from "@/data/studio";

/** Search engines may read everything; the sitemap tells them which pages exist. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${studio.url}/sitemap.xml` };
}
