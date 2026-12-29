// Fixed files: the same for every visitor (also needed by the WordPress static export)
export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site/content";

export default function robots(): MetadataRoute.Robots {
  // /thank-you/ is not blocked here: a crawler has to open it to see its "noindex" tag
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE.origin}/sitemap.xml` };
}
