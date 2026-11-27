import Link from "next/link";
import { ArrowRight, CheckCircle2, CreditCard, Landmark, Scale } from "lucide-react";
import type { AffiliateProduct } from "@/data/products";
import { AffiliateButton } from "./AffiliateButton";

interface ProductCardProps {
  product: AffiliateProduct;
  placement?: string;
  isSelectedForCompare?: boolean;
  onToggleCompare?: (productId: number) => void;
  compareDisabled?: boolean;
}

export function ProductCard({
  product,
  placement = "product_grid",
  isSelectedForCompare = false,
  onToggleCompare,
  compareDisabled = false,
}: ProductCardProps) {
  const detailHref = `/${product.categorySlug}/${product.slug}`;
  const isSponsored = product.listingType === "sponsored";
  const isSampleListing = product.affiliateUrl.includes("example.com");

  return (
    <article className="fintech-card flex flex-col justify-between overflow-hidden p-6">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center rounded-full bg-[#F5F7FB] px-2.5 py-1 text-xs font-medium text-[#475467]">
              {product.category}
            </span>
            {product.highlightBadge ? (
              <span className="inline-flex items-center rounded-full border border-[#00b4d8]/40 bg-[#E0F7FC] px-2.5 py-1 text-xs font-semibold text-[#001d3d]">
                {product.highlightBadge}
              </span>
            ) : null}
          </div>
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide ${
              isSponsored
                ? "border border-amber-200 bg-amber-50 text-amber-800"
                : "border border-emerald-200 bg-emerald-50 text-emerald-800"
            }`}
          >
            {isSponsored ? "Sponsored" : "Organic"}
          </span>
        </div>

        <h3 className="mt-4 text-lg leading-snug font-bold tracking-tight text-[#001d3d]">
          <Link href={detailHref} className="hover:text-[#023e8a]">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[#023e8a]">
          {product.categorySlug === "credit-cards" ? (
            <CreditCard className="h-3.5 w-3.5 text-[#00b4d8]" aria-hidden="true" />
          ) : (
            <Landmark className="h-3.5 w-3.5 text-[#00b4d8]" aria-hidden="true" />
          )}
          <span>{product.provider}</span>
        </p>

        <p className="mt-3 text-sm leading-relaxed text-[#667085]">
          {product.description}
        </p>

        {product.headlineStats && product.headlineStats.length > 0 ? (
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {product.headlineStats.slice(0, 3).map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-[#E5EAF2] bg-[#F5F7FB] px-2.5 py-2"
              >
                <p className="text-[10px] font-semibold tracking-wide text-[#667085] uppercase">
                  {stat.label}
                </p>
                <p className="mt-0.5 text-xs font-bold text-[#001d3d]">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        ) : null}

        <ul className="mt-4 space-y-2">
          {product.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2 text-xs leading-relaxed text-[#475467]"
            >
              <CheckCircle2
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#023e8a]"
                aria-hidden="true"
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <dl className="mt-5 space-y-2 rounded-xl border border-[#E5EAF2] bg-[#F8FAFC] p-3.5 text-xs">
          <div>
            <dt className="font-semibold text-[#001d3d]">Fees &amp; Charges</dt>
            <dd className="mt-0.5 text-[#667085]">{product.fees}</dd>
          </div>
          <div>
            <dt className="font-semibold text-[#001d3d]">Eligibility</dt>
            <dd className="mt-0.5 text-[#667085]">{product.eligibility}</dd>
          </div>
          <div>
            <dt className="font-semibold text-[#001d3d]">Important Terms</dt>
            <dd className="mt-0.5 text-[#667085]">{product.importantTerms}</dd>
          </div>
        </dl>
      </div>

      <div className="mt-5 border-t border-[#E5EAF2] pt-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href={detailHref}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#E5EAF2] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#001d3d] transition-colors hover:border-[#00b4d8] hover:text-[#023e8a]"
          >
            <span>View Details</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <AffiliateButton
            productId={product.id}
            productSlug={product.slug}
            providerName={product.provider}
            affiliateUrl={product.affiliateUrl}
            network={product.affiliateNetwork}
            placement={placement}
            label={isSampleListing ? "Visit Provider" : "Apply Now"}
            className="flex-1"
          />
        </div>

        {onToggleCompare ? (
          <button
            type="button"
            onClick={() => onToggleCompare(product.id)}
            disabled={!isSelectedForCompare && compareDisabled}
            aria-pressed={isSelectedForCompare}
            className={`mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
              isSelectedForCompare
                ? "bg-[#E0F7FC] text-[#001d3d]"
                : "text-[#667085] hover:bg-[#F5F7FB] hover:text-[#001d3d] disabled:cursor-not-allowed disabled:opacity-45"
            }`}
          >
            <Scale className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {isSelectedForCompare
                ? "Selected for Comparison"
                : compareDisabled
                  ? "Max 3 Selected"
                  : "Compare Option"}
            </span>
          </button>
        ) : null}

        <p className="mt-2.5 text-[11px] leading-snug text-[#667085]">
          {isSampleListing ? "Sample listing." : "*T&C apply."} Affiliate link —{" "}
          <Link
            href="/affiliate-disclosure"
            className="underline underline-offset-2 hover:text-[#023e8a]"
          >
            disclosure
          </Link>
          . Verify live rates &amp; terms with provider.
        </p>
      </div>
    </article>
  );
}
