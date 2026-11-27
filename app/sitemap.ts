import type { MetadataRoute } from "next";
import { PRIMARY_CATEGORIES, SUB_CATEGORIES } from "@/data/categories";
import { AFFILIATE_PRODUCTS } from "@/data/products";
import { BLOG_ARTICLES } from "@/data/blog";
import { SITE_CONFIG } from "@/lib/seo";

const LAST_MODIFIED = "2026-11-28";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url;

  const staticRoutes = [
    "",
    "/about",
    "/contact",
    "/blog",
    "/privacy-policy",
    "/terms-and-conditions",
    "/affiliate-disclosure",
    "/financial-disclaimer",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const primaryCategoryRoutes = Object.keys(PRIMARY_CATEGORIES).map((slug) => ({
    url: `${baseUrl}/${slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const subCategoryRoutes = Object.values(SUB_CATEGORIES).map((sub) => ({
    url: `${baseUrl}/${sub.parentCategory}/${sub.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const productRoutes = AFFILIATE_PRODUCTS.map((product) => ({
    url: `${baseUrl}/${product.categorySlug}/${product.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const blogRoutes = BLOG_ARTICLES.map((article) => ({
    url: `${baseUrl}/blog/${article.slug}`,
    lastModified: article.publishedAt,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [
    ...staticRoutes,
    ...primaryCategoryRoutes,
    ...subCategoryRoutes,
    ...productRoutes,
    ...blogRoutes,
  ];
}
