"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { FINANCIAL_SERVICES } from "@/data/categories";
import { AFFILIATE_PRODUCTS } from "@/data/products";
import { BLOG_ARTICLES } from "@/data/blog";
import { SearchBar } from "@/components/common/SearchBar";
import { ServiceCard } from "@/components/home/ServiceCard";
import { ProductCard } from "@/components/products/ProductCard";

export function SearchResultsClient() {
  const searchParams = useSearchParams();
  const rawQuery = searchParams.get("q") ?? "";
  const query = rawQuery.trim().toLowerCase();

  const matchingServices = useMemo(() => {
    if (!query) return FINANCIAL_SERVICES;
    return FINANCIAL_SERVICES.filter(
      (s) =>
        s.title.toLowerCase().includes(query) ||
        s.description.toLowerCase().includes(query)
    );
  }, [query]);

  const matchingProducts = useMemo(() => {
    if (!query) return AFFILIATE_PRODUCTS.slice(0, 6);
    return AFFILIATE_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.provider.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
    );
  }, [query]);

  const matchingArticles = useMemo(() => {
    if (!query) return BLOG_ARTICLES;
    return BLOG_ARTICLES.filter(
      (a) =>
        a.title.toLowerCase().includes(query) ||
        a.excerpt.toLowerCase().includes(query) ||
        a.category.toLowerCase().includes(query)
    );
  }, [query]);

  return (
    <div className="space-y-12">
      <div className="max-w-2xl">
        <SearchBar initialQuery={rawQuery} />
      </div>

      {matchingServices.length > 0 ? (
        <section>
          <h2 className="text-xl font-bold text-[#001d3d]">
            Financial Categories ({matchingServices.length})
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {matchingServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </section>
      ) : null}

      {matchingProducts.length > 0 ? (
        <section>
          <h2 className="text-xl font-bold text-[#001d3d]">
            Product Listings ({matchingProducts.length})
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {matchingProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                placement="search_results"
              />
            ))}
          </div>
        </section>
      ) : null}

      {matchingArticles.length > 0 ? (
        <section>
          <h2 className="text-xl font-bold text-[#001d3d]">
            Educational Guides ({matchingArticles.length})
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {matchingArticles.map((article) => (
              <Link
                key={article.slug}
                href={`/blog/${article.slug}`}
                className="fintech-card flex items-center justify-between p-5"
              >
                <div>
                  <span className="text-xs font-semibold text-[#001d3d]">
                    {article.category}
                  </span>
                  <h3 className="mt-1 text-base font-bold text-[#001d3d]">
                    {article.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#667085]">{article.excerpt}</p>
                </div>
                <ArrowRight
                  className="ml-4 h-4 w-4 shrink-0 text-[#023e8a]"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {matchingServices.length === 0 &&
      matchingProducts.length === 0 &&
      matchingArticles.length === 0 ? (
        <div className="rounded-2xl border border-[#E5EAF2] bg-white p-8 text-center">
          <p className="text-base font-semibold text-[#001d3d]">
            No matching categories, products, or guides found for &ldquo;{rawQuery}&rdquo;.
          </p>
          <p className="mt-1 text-sm text-[#667085]">
            Try searching for credit cards, savings, demat, personal loan, mutual
            funds, or insurance.
          </p>
        </div>
      ) : null}
    </div>
  );
}
