import Link from "next/link";
import {
  PRIMARY_CATEGORIES,
  SUB_CATEGORIES,
  type PrimaryCategorySlug,
} from "@/data/categories";
import {
  getProductsByCategory,
  getProductsBySubCategory,
} from "@/data/products";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ComplianceNotice } from "@/components/common/ComplianceNotice";
import { CategoryCatalogClient } from "./CategoryCatalogClient";
import { CategoryFaqSection } from "./CategoryFaqSection";

interface CategoryPageTemplateProps {
  categorySlug: PrimaryCategorySlug;
  subCategorySlug?: string;
}

export function CategoryPageTemplate({
  categorySlug,
  subCategorySlug,
}: CategoryPageTemplateProps) {
  const primary = PRIMARY_CATEGORIES[categorySlug];
  const subMeta = subCategorySlug ? SUB_CATEGORIES[subCategorySlug] : undefined;

  const heading = subMeta ? subMeta.heading : primary.heading;
  const intro = subMeta ? subMeta.intro : primary.intro;
  const faqs = subMeta ? subMeta.faqs : primary.faqs;

  const products = subMeta
    ? getProductsBySubCategory(subMeta.slug)
    : getProductsByCategory(categorySlug);

  const breadcrumbItems = subMeta
    ? [
        { label: primary.title, href: `/${primary.slug}` },
        { label: subMeta.title },
      ]
    : [{ label: primary.title }];

  const subCategoryOptions = primary.subCategories
    .map((slug) => SUB_CATEGORIES[slug])
    .filter(Boolean)
    .map((item) => ({ slug: item.slug, label: item.title }));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <Breadcrumb items={breadcrumbItems} />

      <header className="rounded-[24px] border border-[#E5EAF2] bg-white p-6 shadow-[0_2px_12px_rgba(16,24,40,0.03)] sm:p-10">
        <span className="inline-flex rounded-full bg-[#E0F7FC] px-3 py-1 text-xs font-semibold text-[#001d3d]">
          {primary.title} Discovery · India
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#001d3d] sm:text-4xl">
          {heading}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#667085]">
          {intro}
        </p>

        {primary.subCategories.length > 0 ? (
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <Link
              href={`/${primary.slug}`}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                !subMeta
                  ? "bg-[#023e8a] text-white"
                  : "border border-[#E5EAF2] bg-[#F5F7FB] text-[#475467] hover:border-[#00b4d8]"
              }`}
            >
              All {primary.title}
            </Link>
            {primary.subCategories.map((slug) => {
              const sub = SUB_CATEGORIES[slug];
              if (!sub) return null;
              const isCurrent = subMeta?.slug === sub.slug;
              return (
                <Link
                  key={sub.slug}
                  href={`/${primary.slug}/${sub.slug}`}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    isCurrent
                      ? "bg-[#023e8a] text-white"
                      : "border border-[#E5EAF2] bg-[#F5F7FB] text-[#475467] hover:border-[#00b4d8] hover:text-[#001d3d]"
                  }`}
                >
                  {sub.title}
                </Link>
              );
            })}
          </div>
        ) : null}
      </header>

      <div className="mt-6">
        <ComplianceNotice variant="affiliate" />
      </div>

      <section className="mt-8" aria-label="Product Listings">
        <CategoryCatalogClient
          products={products}
          subCategoryOptions={subMeta ? undefined : subCategoryOptions}
          placement={subMeta ? `subcategory_${subMeta.slug}` : `category_${primary.slug}`}
        />
      </section>

      <CategoryFaqSection
        faqs={faqs}
        relatedCategories={primary.relatedCategories}
      />
    </div>
  );
}
