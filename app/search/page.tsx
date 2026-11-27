import { Suspense } from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { SearchResultsClient } from "@/components/common/SearchResultsClient";

export const metadata: Metadata = buildPageMetadata({
  title: "Search Financial Products & Guides",
  description:
    "Search across financial categories, sample product listings, and educational guides in India.",
  path: "/search",
});

export default function SearchPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <Breadcrumb items={[{ label: "Search" }]} />
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-[#001d3d]">
          Search Financial Categories &amp; Guides
        </h1>
        <p className="mt-2 text-base text-[#667085]">
          Find banking, credit card, loan, investment, and insurance resources.
        </p>
      </header>
      <Suspense
        fallback={
          <div className="rounded-2xl border border-[#E5EAF2] bg-white p-8 text-sm text-[#667085]">
            Loading search results...
          </div>
        }
      >
        <SearchResultsClient />
      </Suspense>
    </div>
  );
}
