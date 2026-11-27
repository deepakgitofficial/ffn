"use client";

import { useState, useMemo } from "react";
import type { AffiliateProduct } from "@/data/products";
import { ProductCard } from "./ProductCard";
import {
  ProductFilters,
  type ListingFilter,
  type SortOption,
} from "./ProductFilters";
import { ProductComparison } from "./ProductComparison";

interface CategoryCatalogClientProps {
  products: AffiliateProduct[];
  subCategoryOptions?: { slug: string; label: string }[];
  placement?: string;
}

export function CategoryCatalogClient({
  products,
  subCategoryOptions,
  placement = "category_page",
}: CategoryCatalogClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [listingFilter, setListingFilter] = useState<ListingFilter>("all");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [activeSubCategory, setActiveSubCategory] = useState("all");
  const [selectedCompareIds, setSelectedCompareIds] = useState<number[]>(() =>
    products.slice(0, 2).map((p) => p.id)
  );

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = products.filter((product) => {
      const matchesSub =
        activeSubCategory === "all" ||
        product.subCategorySlug === activeSubCategory;
      const matchesListing =
        listingFilter === "all" || product.listingType === listingFilter;
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.provider.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.features.some((f) => f.toLowerCase().includes(query));

      return matchesSub && matchesListing && matchesQuery;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === "name-asc") return a.name.localeCompare(b.name);
      if (sortBy === "name-desc") return b.name.localeCompare(a.name);
      if (sortBy === "provider") return a.provider.localeCompare(b.provider);
      return Number(b.featured) - Number(a.featured);
    });
  }, [products, searchQuery, listingFilter, sortBy, activeSubCategory]);

  const compareProducts = useMemo(
    () => products.filter((p) => selectedCompareIds.includes(p.id)),
    [products, selectedCompareIds]
  );

  function toggleCompare(productId: number) {
    setSelectedCompareIds((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }
      if (prev.length >= 3) return prev;
      return [...prev, productId];
    });
  }

  return (
    <div className="space-y-8">
      <ProductFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        listingFilter={listingFilter}
        onListingFilterChange={setListingFilter}
        sortBy={sortBy}
        onSortChange={setSortBy}
        subCategoryOptions={subCategoryOptions}
        activeSubCategory={activeSubCategory}
        onSubCategoryChange={setActiveSubCategory}
        totalCount={products.length}
      />

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              placement={placement}
              isSelectedForCompare={selectedCompareIds.includes(product.id)}
              onToggleCompare={toggleCompare}
              compareDisabled={selectedCompareIds.length >= 3}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-[#E5EAF2] bg-white p-8 text-center">
          <p className="text-base font-semibold text-[#001d3d]">
            No options match your current filters.
          </p>
          <p className="mt-1 text-sm text-[#667085]">
            Try clearing your search term or switching back to &ldquo;All&rdquo;
            listings.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setListingFilter("all");
              setActiveSubCategory("all");
            }}
            className="mt-4 rounded-xl bg-[#023e8a] px-4 py-2 text-sm font-semibold text-white hover:bg-[#001d3d]"
          >
            Reset Filters
          </button>
        </div>
      )}

      {products.length >= 2 ? (
        <ProductComparison
          products={compareProducts}
          onRemove={(id) =>
            setSelectedCompareIds((prev) => prev.filter((item) => item !== id))
          }
          onClear={() => setSelectedCompareIds([])}
        />
      ) : null}
    </div>
  );
}
