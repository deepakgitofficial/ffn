import { notFound } from "next/navigation";
import { SUB_CATEGORIES, type PrimaryCategorySlug } from "@/data/categories";
import { getProductBySlug } from "@/data/products";
import { CategoryPageTemplate } from "./CategoryPageTemplate";
import { ProductDetailTemplate } from "./ProductDetailTemplate";

interface CategorySlugResolverProps {
  categorySlug: PrimaryCategorySlug;
  slug: string;
}

/**
 * Resolves a dynamic `[slug]` under a primary category to either
 * a sub-category listing page or an individual product detail page.
 */
export function CategorySlugResolver({
  categorySlug,
  slug,
}: CategorySlugResolverProps) {
  const subMeta = SUB_CATEGORIES[slug];
  if (subMeta && subMeta.parentCategory === categorySlug) {
    return (
      <CategoryPageTemplate
        categorySlug={categorySlug}
        subCategorySlug={subMeta.slug}
      />
    );
  }

  const product = getProductBySlug(slug);
  if (product && product.categorySlug === categorySlug) {
    return <ProductDetailTemplate product={product} />;
  }

  notFound();
}
