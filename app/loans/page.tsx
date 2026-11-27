import type { Metadata } from "next";
import { PRIMARY_CATEGORIES } from "@/data/categories";
import { buildPageMetadata } from "@/lib/seo";
import { CategoryPageTemplate } from "@/components/products/CategoryPageTemplate";

const meta = PRIMARY_CATEGORIES.loans;

export const metadata: Metadata = buildPageMetadata({
  title: meta.seoTitle,
  description: meta.seoDescription,
  path: "/loans",
  keywords: meta.keywords,
});

export default function LoansPage() {
  return <CategoryPageTemplate categorySlug="loans" />;
}
