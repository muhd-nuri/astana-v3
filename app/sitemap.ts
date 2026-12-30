import type { MetadataRoute } from "next"

import { siteUrl } from "@/lib/links"

const paths = [
  "",
  "/features",
  "/industries",
  "/pricing",
  "/moving",
  "/about",
  "/contact",
  "/blog",
  "/legal/privacy",
  "/legal/terms",
  "/legal/mcbiz-pos-privacy",
  "/legal/mcbiz-pos-terms",
]

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: `${siteUrl}${path}` }))
}
