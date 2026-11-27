import type { Metadata } from "next";
import { PRIMARY_CATEGORIES } from "@/data/categories";
import { buildPageMetadata } from "@/lib/seo";
import { CategoryPageTemplate } from "@/components/products/CategoryPageTemplate";

const meta = PRIMARY_CATEGORIES.investments;

export const metadata: Metadata = buildPageMetadata({
  title: meta.seoTitle,
  description: meta.seoDescription,
  path: "/investments",
  keywords: meta.keywords,
});

export default function InvestmentsPage() {
  return <CategoryPageTemplate categorySlug="investments" />;
}
