import type { MetadataRoute } from "next";
import { TOOLS } from "@/lib/registry/tools";
import { CATEGORIES } from "@/lib/registry/categories";
import { hasCategoryPage } from "@/lib/registry/category-links";
import { siteConfig } from "@/lib/config/site";
import { GUIDES } from "@/lib/content/guides";
import {
  CONTENT_UPDATED,
  PAGE_UPDATED_9_NOV,
  PAGE_UPDATED_18_NOV,
  PAGE_UPDATED_23_NOV,
  PAGE_UPDATED_23_DEC,
  TOOL_CONTENT_UPDATED,
} from "@/lib/seo/content-updated";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const policyPages = ["/about", "/contact", "/privacy", "/terms"].map((path) => ({
    url: `${base}${path}`,
    lastModified:
      path === "/contact" || path === "/terms"
        ? PAGE_UPDATED_23_NOV
        : path === "/about"
          ? PAGE_UPDATED_23_DEC
          : path === "/privacy"
            ? PAGE_UPDATED_18_NOV
            : PAGE_UPDATED_9_NOV,
    changeFrequency: "yearly" as const,
    priority: 0.4,
  }));
  const updatedHubs = ["", "/tools"].map((path) => ({
    url: `${base}${path}`,
    lastModified: CONTENT_UPDATED,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.6,
  }));
  const categoryPages = CATEGORIES.filter((c) => hasCategoryPage(c.id)).map((c) => ({
    url: `${base}/categories/${c.id}`,
    lastModified: PAGE_UPDATED_23_DEC,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));
  const toolPages = TOOLS.map((t) => ({
    url: `${base}/tools/${t.slug}`,
    lastModified: TOOL_CONTENT_UPDATED[t.slug] ?? CONTENT_UPDATED,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));
  const guidePages = [
    { url: `${base}/guides`, lastModified: new Date(`${GUIDES[0]?.updated ?? "2026-12-14"}T00:00:00Z`), changeFrequency: "weekly" as const, priority: 0.7 },
    ...GUIDES.map((g) => ({
      url: `${base}/guides/${g.slug}`,
      lastModified: new Date(`${g.updated}T00:00:00Z`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
  return [...updatedHubs, ...policyPages, ...categoryPages, ...toolPages, ...guidePages];
}
