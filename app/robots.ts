import type { MetadataRoute } from "next"

import { isLiveSite, siteUrl } from "@/lib/links"

export default function robots(): MetadataRoute.Robots {
  // A test site stays readable, so that search engines can see its "noindex".
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: isLiveSite ? `${siteUrl}/sitemap.xml` : undefined,
  }
}
