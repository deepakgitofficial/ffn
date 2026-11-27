import type { Metadata } from "next";
import { PRIMARY_CATEGORIES } from "@/data/categories";
import { buildPageMetadata } from "@/lib/seo";
import { CategoryPageTemplate } from "@/components/products/CategoryPageTemplate";

const meta = PRIMARY_CATEGORIES.banking;

export const metadata: Metadata = buildPageMetadata({
  title: meta.seoTitle,
  description: meta.seoDescription,
  path: "/banking",
  keywords: meta.keywords,
});

export default function BankingPage() {
  return <CategoryPageTemplate categorySlug="banking" />;
}
