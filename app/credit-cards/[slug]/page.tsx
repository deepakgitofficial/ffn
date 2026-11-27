import type { Metadata } from "next";
import {
  buildCategorySlugMetadata,
  getCategoryDynamicParams,
} from "@/lib/categoryRoutes";
import { CategorySlugResolver } from "@/components/products/CategorySlugResolver";

export function generateStaticParams() {
  return getCategoryDynamicParams("credit-cards");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return buildCategorySlugMetadata("credit-cards", slug);
}

export default async function CreditCardsSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <CategorySlugResolver categorySlug="credit-cards" slug={slug} />;
}
