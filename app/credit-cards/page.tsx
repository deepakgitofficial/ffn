import type { Metadata } from "next";
import { PRIMARY_CATEGORIES } from "@/data/categories";
import { buildPageMetadata } from "@/lib/seo";
import { CategoryPageTemplate } from "@/components/products/CategoryPageTemplate";

const meta = PRIMARY_CATEGORIES["credit-cards"];

export const metadata: Metadata = buildPageMetadata({
  title: meta.seoTitle,
  description: meta.seoDescription,
  path: "/credit-cards",
  keywords: meta.keywords,
});

export default function CreditCardsPage() {
  return <CategoryPageTemplate categorySlug="credit-cards" />;
}
