"use client";

import Link from "next/link";
import { Scale, X } from "lucide-react";
import type { AffiliateProduct } from "@/data/products";
import { AffiliateButton } from "./AffiliateButton";

interface ProductComparisonProps {
  products: AffiliateProduct[];
  onRemove?: (productId: number) => void;
  onClear?: () => void;
}

export function ProductComparison({
  products,
  onRemove,
  onClear,
}: ProductComparisonProps) {
  if (products.length < 2) {
    return (
      <div className="rounded-2xl border border-dashed border-[#00b4d8] bg-white p-6 text-center">
        <Scale className="mx-auto h-6 w-6 text-[#023e8a]" aria-hidden="true" />
        <h3 className="mt-2 text-base font-bold text-[#001d3d]">
          Side-by-Side Comparison
        </h3>
        <p className="mt-1 text-sm text-[#667085]">
          Select at least 2 options using the &ldquo;Compare Option&rdquo; button on
          the cards above to compare fees, eligibility, and key terms side by side.
        </p>
      </div>
    );
  }

  return (
    <section
      aria-label="Product Comparison Table"
      className="rounded-[20px] border border-[#E5EAF2] bg-white p-5 shadow-[0_4px_18px_rgba(16,24,40,0.04)] sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-[#001d3d]">
            Side-by-Side Comparison ({products.length} selected)
          </h3>
          <p className="text-xs text-[#667085]">
            Sample comparison view. Always confirm final terms and charges on the
            provider&rsquo;s official website.
          </p>
        </div>
        {onClear ? (
          <button
            type="button"
            onClick={onClear}
            className="rounded-lg border border-[#E5EAF2] px-3 py-1.5 text-xs font-semibold text-[#475467] hover:bg-[#F5F7FB] hover:text-[#001d3d]"
          >
            Clear Selection
          </button>
        ) : null}
      </div>

      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#E5EAF2] bg-[#F8FAFC]">
              <th className="w-44 p-3.5 text-xs font-semibold tracking-wide text-[#667085] uppercase">
                Attribute
              </th>
              {products.map((product) => (
                <th key={product.id} className="p-3.5 align-top">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link
                        href={`/${product.categorySlug}/${product.slug}`}
                        className="font-bold text-[#001d3d] hover:text-[#023e8a]"
                      >
                        {product.name}
                      </Link>
                      <p className="mt-0.5 text-xs font-medium text-[#001d3d]">
                        {product.provider}
                      </p>
                    </div>
                    {onRemove ? (
                      <button
                        type="button"
                        onClick={() => onRemove(product.id)}
                        aria-label={`Remove ${product.name} from comparison`}
                        className="rounded-lg p-1 text-[#667085] hover:bg-[#E5EAF2] hover:text-[#001d3d]"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    ) : null}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F1F4F9] text-xs leading-relaxed text-[#475467]">
            <tr>
              <th scope="row" className="p-3.5 font-semibold text-[#001d3d]">
                Listing Type
              </th>
              {products.map((product) => (
                <td key={product.id} className="p-3.5">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase ${
                      product.listingType === "sponsored"
                        ? "bg-amber-50 text-amber-800"
                        : "bg-emerald-50 text-emerald-800"
                    }`}
                  >
                    {product.listingType === "sponsored"
                      ? "Sponsored"
                      : "Organic"}
                  </span>
                </td>
              ))}
            </tr>
            <tr>
              <th scope="row" className="p-3.5 font-semibold text-[#001d3d]">
                Category
              </th>
              {products.map((product) => (
                <td key={product.id} className="p-3.5">
                  {product.category}
                </td>
              ))}
            </tr>
            <tr>
              <th scope="row" className="p-3.5 font-semibold text-[#001d3d]">
                Fees &amp; Charges
              </th>
              {products.map((product) => (
                <td key={product.id} className="p-3.5">
                  {product.fees}
                </td>
              ))}
            </tr>
            <tr>
              <th scope="row" className="p-3.5 font-semibold text-[#001d3d]">
                Eligibility
              </th>
              {products.map((product) => (
                <td key={product.id} className="p-3.5">
                  {product.eligibility}
                </td>
              ))}
            </tr>
            <tr>
              <th scope="row" className="p-3.5 font-semibold text-[#001d3d]">
                Key Features
              </th>
              {products.map((product) => (
                <td key={product.id} className="p-3.5">
                  <ul className="list-disc space-y-1 pl-4">
                    {product.features.map((feat) => (
                      <li key={feat}>{feat}</li>
                    ))}
                  </ul>
                </td>
              ))}
            </tr>
            <tr>
              <th scope="row" className="p-3.5 font-semibold text-[#001d3d]">
                Important Terms
              </th>
              {products.map((product) => (
                <td key={product.id} className="p-3.5">
                  {product.importantTerms}
                </td>
              ))}
            </tr>
            <tr>
              <th scope="row" className="p-3.5 font-semibold text-[#001d3d]">
                Action
              </th>
              {products.map((product) => (
                <td key={product.id} className="p-3.5">
                  <AffiliateButton
                    productId={product.id}
                    productSlug={product.slug}
                    providerName={product.provider}
                    affiliateUrl={product.affiliateUrl}
                    network={product.affiliateNetwork}
                    placement="comparison_table"
                    className="w-full py-2 text-xs"
                  />
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
