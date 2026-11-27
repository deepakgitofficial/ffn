import Link from "next/link";
import { AlertTriangle, ArrowLeft, CheckCircle2, CreditCard, Landmark } from "lucide-react";
import {
  AFFILIATE_PRODUCTS,
  type AffiliateProduct,
} from "@/data/products";
import { PRIMARY_CATEGORIES } from "@/data/categories";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ComplianceNotice } from "@/components/common/ComplianceNotice";
import { AffiliateButton } from "./AffiliateButton";
import { ProductCard } from "./ProductCard";

interface ProductDetailTemplateProps {
  product: AffiliateProduct;
}

export function ProductDetailTemplate({ product }: ProductDetailTemplateProps) {
  const category = PRIMARY_CATEGORIES[product.categorySlug];
  const isSponsored = product.listingType === "sponsored";
  const isSampleListing = product.affiliateUrl.includes("example.com");

  const relatedProducts = AFFILIATE_PRODUCTS.filter(
    (item) =>
      item.categorySlug === product.categorySlug && item.id !== product.id
  ).slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <Breadcrumb
        items={[
          { label: category.title, href: `/${category.slug}` },
          { label: product.name },
        ]}
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <section className="rounded-[24px] border border-[#E5EAF2] bg-white p-6 shadow-[0_4px_16px_rgba(0,29,61,0.04)] sm:p-8">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-[#E0F7FC] px-3 py-1 text-xs font-semibold text-[#001d3d]">
                {product.category}
              </span>
              {product.highlightBadge ? (
                <span className="rounded-full border border-[#00b4d8]/50 bg-[#F0FAFF] px-3 py-1 text-xs font-semibold text-[#023e8a]">
                  {product.highlightBadge}
                </span>
              ) : null}
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold uppercase ${
                  isSponsored
                    ? "border border-amber-200 bg-amber-50 text-amber-800"
                    : "border border-emerald-200 bg-emerald-50 text-emerald-800"
                }`}
              >
                {isSponsored ? "Sponsored Placement" : "Organic Listing"}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#001d3d] sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-2 inline-flex items-center gap-2 text-base font-semibold text-[#023e8a]">
              {product.categorySlug === "credit-cards" ? (
                <CreditCard className="h-4 w-4 text-[#00b4d8]" aria-hidden="true" />
              ) : (
                <Landmark className="h-4 w-4 text-[#00b4d8]" aria-hidden="true" />
              )}
              <span>Offered by {product.provider}</span>
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#667085]">
              {product.description}
            </p>

            {product.headlineStats && product.headlineStats.length > 0 ? (
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {product.headlineStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-[#E5EAF2] bg-[#F5F7FB] p-4"
                  >
                    <p className="text-xs font-semibold tracking-wide text-[#667085] uppercase">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-base font-bold text-[#001d3d]">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>
            ) : null}

            <div className="mt-7">
              <h2 className="text-lg font-bold text-[#001d3d]">
                Key Highlights &amp; Benefits
              </h2>
              <ul className="mt-3 space-y-2.5">
                {product.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-[#475467]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#023e8a]"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="rounded-[24px] border border-[#E5EAF2] bg-white p-6 sm:p-8">
            <h2 className="text-lg font-bold text-[#001d3d]">
              Fees, Eligibility &amp; Important Terms
            </h2>
            <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#E5EAF2] bg-[#F8FAFC] p-4">
                <dt className="text-xs font-semibold tracking-wide text-[#001d3d] uppercase">
                  Applicable Fees &amp; Charges
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-[#667085]">
                  {product.fees}
                </dd>
              </div>
              <div className="rounded-2xl border border-[#E5EAF2] bg-[#F8FAFC] p-4">
                <dt className="text-xs font-semibold tracking-wide text-[#001d3d] uppercase">
                  Eligibility Information
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-[#667085]">
                  {product.eligibility}
                </dd>
              </div>
              <div className="rounded-2xl border border-[#E5EAF2] bg-[#F8FAFC] p-4 sm:col-span-2">
                <dt className="text-xs font-semibold tracking-wide text-[#001d3d] uppercase">
                  Important Terms
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-[#667085]">
                  {product.importantTerms}
                </dd>
              </div>
            </dl>

            <div className="mt-5 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-sm text-amber-950">
              <AlertTriangle
                className="mt-0.5 h-5 w-5 shrink-0 text-amber-700"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold">Risks &amp; Verification Notice</p>
                <p className="mt-1 leading-relaxed text-amber-900">
                  {product.risksAndNotes}
                </p>
              </div>
            </div>
          </section>
        </div>

        <aside className="space-y-6 lg:col-span-4">
          <div className="sticky top-24 rounded-[24px] border border-[#E5EAF2] bg-white p-6 shadow-[0_8px_24px_rgba(0,29,61,0.06)]">
            <h2 className="text-lg font-bold text-[#001d3d]">
              {isSampleListing
                ? "Next Step: Verify with Provider"
                : `Open with ${product.provider}`}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#667085]">
              Review official rates, MITC/KFS disclosures, and current
              eligibility directly on {product.provider}&rsquo;s portal before
              applying.
            </p>

            <div className="mt-5">
              <AffiliateButton
                productId={product.id}
                productSlug={product.slug}
                providerName={product.provider}
                affiliateUrl={product.affiliateUrl}
                network={product.affiliateNetwork}
                placement="product_detail_sidebar"
                label={isSampleListing ? "Visit Provider Site" : "Apply Now on Partner Site"}
                className="w-full py-3"
              />
            </div>

            <div className="mt-4">
              <ComplianceNotice variant="affiliate" />
            </div>

            <div className="mt-5 border-t border-[#E5EAF2] pt-4">
              <Link
                href={`/${category.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#023e8a] hover:text-[#001d3d]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to all {category.title}</span>
              </Link>
            </div>
          </div>
        </aside>
      </div>

      {relatedProducts.length > 0 ? (
        <section className="mt-14" aria-labelledby="related-products-heading">
          <h2
            id="related-products-heading"
            className="text-2xl font-bold tracking-tight text-[#001d3d]"
          >
            Other Options in {category.title}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                placement="product_detail_related"
              />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
