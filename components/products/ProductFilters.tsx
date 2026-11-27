"use client";

import { Search, SlidersHorizontal } from "lucide-react";

export type ListingFilter = "all" | "organic" | "sponsored";
export type SortOption = "featured" | "name-asc" | "name-desc" | "provider";

interface ProductFiltersProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  listingFilter: ListingFilter;
  onListingFilterChange: (value: ListingFilter) => void;
  sortBy: SortOption;
  onSortChange: (value: SortOption) => void;
  subCategoryOptions?: { slug: string; label: string }[];
  activeSubCategory?: string;
  onSubCategoryChange?: (slug: string) => void;
  totalCount: number;
}

export function ProductFilters({
  searchQuery,
  onSearchChange,
  listingFilter,
  onListingFilterChange,
  sortBy,
  onSortChange,
  subCategoryOptions,
  activeSubCategory = "all",
  onSubCategoryChange,
  totalCount,
}: ProductFiltersProps) {
  return (
    <div className="rounded-2xl border border-[#E5EAF2] bg-white p-4 shadow-[0_2px_10px_rgba(16,24,40,0.03)] sm:p-5">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-center">
        <div className="relative md:col-span-5">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#667085]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Filter by product, provider, or feature..."
            aria-label="Filter products in this category"
            className="w-full rounded-xl border border-[#E5EAF2] bg-[#F5F7FB] py-2.5 pr-3.5 pl-10 text-sm text-[#001d3d] placeholder:text-[#98A2B3] focus:border-[#023e8a] focus:bg-white focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 md:col-span-4">
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#667085]">
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            Listing:
          </span>
          {(
            [
              { value: "all", label: "All" },
              { value: "organic", label: "Organic" },
              { value: "sponsored", label: "Sponsored" },
            ] as const
          ).map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => onListingFilterChange(item.value)}
              aria-pressed={listingFilter === item.value}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                listingFilter === item.value
                  ? "bg-[#023e8a] text-white"
                  : "bg-[#F5F7FB] text-[#475467] hover:bg-[#E0F7FC] hover:text-[#001d3d]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2 md:col-span-3 md:justify-end">
          <label htmlFor="product-sort" className="text-xs font-semibold text-[#667085]">
            Sort:
          </label>
          <select
            id="product-sort"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="rounded-xl border border-[#E5EAF2] bg-[#F5F7FB] px-3 py-2 text-xs font-semibold text-[#001d3d] focus:border-[#023e8a] focus:bg-white focus:outline-none"
          >
            <option value="featured">Featured First</option>
            <option value="name-asc">Name (A–Z)</option>
            <option value="name-desc">Name (Z–A)</option>
            <option value="provider">Provider (A–Z)</option>
          </select>
        </div>
      </div>

      {subCategoryOptions && subCategoryOptions.length > 1 && onSubCategoryChange ? (
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#F1F4F9] pt-3.5">
          <span className="text-xs font-semibold text-[#667085]">Sub-category:</span>
          <button
            type="button"
            onClick={() => onSubCategoryChange("all")}
            className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
              activeSubCategory === "all"
                ? "bg-[#E0F7FC] font-semibold text-[#001d3d]"
                : "bg-[#F5F7FB] text-[#475467] hover:text-[#001d3d]"
            }`}
          >
            All ({totalCount})
          </button>
          {subCategoryOptions.map((option) => (
            <button
              key={option.slug}
              type="button"
              onClick={() => onSubCategoryChange(option.slug)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                activeSubCategory === option.slug
                  ? "bg-[#E0F7FC] font-semibold text-[#001d3d]"
                  : "bg-[#F5F7FB] text-[#475467] hover:text-[#001d3d]"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
