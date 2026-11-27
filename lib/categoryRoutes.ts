import type { Metadata } from "next";
import {
  PRIMARY_CATEGORIES,
  SUB_CATEGORIES,
  type PrimaryCategorySlug,
} from "@/data/categories";
import { AFFILIATE_PRODUCTS, getProductBySlug } from "@/data/products";
import { buildPageMetadata } from "@/lib/seo";

/**
 * Generate all static route params (sub-categories + products) for a primary category.
 */
export function getCategoryDynamicParams(categorySlug: PrimaryCategorySlug) {
  const subParams = PRIMARY_CATEGORIES[categorySlug].subCategories.map(
    (slug) => ({ slug })
  );
  const productParams = AFFILIATE_PRODUCTS.filter(
    (product) => product.categorySlug === categorySlug
  ).map((product) => ({ slug: product.slug }));

  return [...subParams, ...productParams];
}

/**
 * Generate SEO metadata for either a sub-category or a product detail page.
 */
export function buildCategorySlugMetadata(
  categorySlug: PrimaryCategorySlug,
  slug: string
): Metadata {
  const subMeta = SUB_CATEGORIES[slug];
  if (subMeta && subMeta.parentCategory === categorySlug) {
    return buildPageMetadata({
      title: subMeta.seoTitle,
      description: subMeta.seoDescription,
      path: `/${categorySlug}/${subMeta.slug}`,
      keywords: subMeta.keywords,
    });
  }

  const product = getProductBySlug(slug);
  if (product && product.categorySlug === categorySlug) {
    return buildPageMetadata({
      title: `${product.name} — ${product.provider}`,
      description: `${product.description} Review fees, eligibility checkpoints, and important terms before visiting the provider.`,
      path: `/${categorySlug}/${product.slug}`,
      keywords: [product.category, product.provider, `${product.category} India`],
    });
  }

  return buildPageMetadata({
    title: "Option Not Found",
    description: "The requested financial product or category was not found.",
    path: `/${categorySlug}`,
  });
}
