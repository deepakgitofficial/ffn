import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedProducts } from "@/data/products";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ComplianceNotice } from "@/components/common/ComplianceNotice";
import { ProductCard } from "@/components/products/ProductCard";

export function FeaturedProducts() {
  const products = getFeaturedProducts();

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Featured Discovery"
            title="Popular Financial Products"
            description="Curated financial options across credit cards, savings accounts, investing, and loans. Sponsored placements are clearly marked; verify live rates and terms directly with providers."
            align="left"
          />
          <Link
            href="/credit-cards"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#E5EAF2] bg-white px-4 py-2.5 text-sm font-semibold text-[#001d3d] transition-colors hover:border-[#00b4d8] hover:text-[#023e8a]"
          >
            <span>Browse All Categories</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6">
          <ComplianceNotice variant="affiliate" />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              placement="homepage_featured"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
