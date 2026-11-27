import type { Metadata } from "next";
import {
  buildCategorySlugMetadata,
  getCategoryDynamicParams,
} from "@/lib/categoryRoutes";
import { CategorySlugResolver } from "@/components/products/CategorySlugResolver";

export function generateStaticParams() {
  return getCategoryDynamicParams("banking");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return buildCategorySlugMetadata("banking", slug);
}

export default async function BankingSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <CategorySlugResolver categorySlug="banking" slug={slug} />;
}
