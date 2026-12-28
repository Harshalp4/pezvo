export const dynamic = "force-dynamic";
import { revoraPages } from "@/lib/revora-content";
import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { CARE_SERVICES } from "@/lib/care-services";
import { ARTICLES } from "@/lib/journal";
import { LOCAL_CONTENT_UPDATED, LOCAL_PAGES } from "@/lib/local-seo";

const ROUTES: Array<{ path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[0]["changeFrequency"] }> = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" },
  { path: "/pricing", priority: 0.9, changeFrequency: "weekly" },
  // Area pages: Dombivli East 421204 hub, its spokes, and the honest Kalyan / Dombivli West page.
  ...LOCAL_PAGES.map(p => ({ path: p.path, priority: p.path === "/laundry/dombivli-east" ? 0.9 : 0.7, changeFrequency: "monthly" as const })),
  ...CARE_SERVICES.map(s=>({path:`/services/${s.slug}`,priority:0.8,changeFrequency:"monthly" as const})),
  {path:"/app",priority:0.7,changeFrequency:"monthly"},
  {path:"/stores",priority:0.8,changeFrequency:"monthly"},
  {path:"/franchise",priority:0.4,changeFrequency:"monthly"},
  { path: "/services", priority: 0.9, changeFrequency: "monthly" },
  { path: "/how-it-works", priority: 0.7, changeFrequency: "monthly" },
  { path: "/book-pickup", priority: 0.8, changeFrequency: "monthly" },
  { path: "/offers", priority: 0.6, changeFrequency: "weekly" },
  { path: "/insights", priority: 0.6, changeFrequency: "weekly" },
  { path: "/gallery", priority: 0.7, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.7, changeFrequency: "monthly" },
  ...ARTICLES.map(a => ({path: `/blog/${a.slug}`, priority: 0.6, changeFrequency: "monthly" as const})),
  { path: "/faq", priority: 0.7, changeFrequency: "monthly" },
  { path: "/about", priority: 0.5, changeFrequency: "yearly" },
  { path: "/business", priority: 0.5, changeFrequency: "monthly" },
  // Contact also carries the coverage section, so it changes with the zone list.
  { path: "/contact", priority: 0.8, changeFrequency: "weekly" },
  { path: "/privacy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.2, changeFrequency: "yearly" },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Preserve the established sitemap when the optional campaign feed is offline.
  const pages = await revoraPages().catch(() => []);
  // lastmod: the date the site copy was last reviewed (rebrand, rupee rewards and
  // local pages all shipped in this pass). Campaign pages carry their own date.
  const reviewed = new Date(LOCAL_CONTENT_UPDATED);
  return [
    ...ROUTES.map(r => ({...r, lastModified: reviewed})),
    ...pages.map(p => ({path: "/insights/" + p.slug, priority: 0.6, changeFrequency: "monthly" as const, lastModified: validDate(p.publishedAt) ?? reviewed})),
  ].map((r) => ({
    url: r.path === "/" ? site.url : `${site.url}${r.path}`,
    lastModified: r.lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}

function validDate(raw: string): Date | undefined {
  const d = new Date(raw);
  return Number.isNaN(d.getTime()) ? undefined : d;
}
