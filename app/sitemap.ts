import type { MetadataRoute } from "next"
import { getPublishedBlogs } from "@/lib/public-blogs"
import { blogSitemap, siteUrl } from "@/lib/blog-seo"
const contentPaths = ["/about", "/privacy-policy", "/cookie-policy", "/terms-and-conditions"]
export const dynamic = "force-dynamic"
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return [
    ...contentPaths.map(path => ({ url: `${siteUrl}${path}` })),
    ...blogSitemap(await getPublishedBlogs()),
  ]
}
