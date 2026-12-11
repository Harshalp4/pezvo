import type { MetadataRoute } from "next";
import { site, INDEXABLE_SITE } from "@/lib/site";
export default function robots(): MetadataRoute.Robots {
  return {rules:INDEXABLE_SITE?{userAgent:"*",allow:"/",disallow:["/api/"]}:{userAgent:"*",disallow:"/"},sitemap:`${site.url}/sitemap.xml`};
}
