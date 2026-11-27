"use client";

import { ExternalLink } from "lucide-react";
import {
  buildTrackedAffiliateUrl,
  type AffiliateNetworkId,
} from "@/data/affiliateConfig";
import { cn } from "@/lib/utils";

interface AffiliateButtonProps {
  productId: number;
  productSlug: string;
  providerName: string;
  affiliateUrl: string;
  network: AffiliateNetworkId;
  placement?: string;
  label?: string;
  className?: string;
}

export function AffiliateButton({
  productId,
  productSlug,
  providerName,
  affiliateUrl,
  network,
  placement = "product_card",
  label = "Visit Provider",
  className,
}: AffiliateButtonProps) {
  const trackedUrl = buildTrackedAffiliateUrl({
    baseUrl: affiliateUrl,
    network,
    productSlug,
    placement,
  });

  function handleClick() {
    try {
      const payload = JSON.stringify({
        productId,
        productSlug,
        network,
        placement,
      });

      if (typeof navigator !== "undefined" && "sendBeacon" in navigator) {
        const blob = new Blob([payload], { type: "application/json" });
        navigator.sendBeacon("/api/track-affiliate", blob);
      }
    } catch {
      // Never block outbound navigation if telemetry fails
    }
  }

  return (
    <a
      href={trackedUrl}
      target="_blank"
      rel="sponsored noopener noreferrer"
      onClick={handleClick}
      aria-label={`${label} — ${providerName} (opens external site in new tab)`}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#00b4d8]/30 bg-[#023e8a] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#00b4d8] hover:bg-[#001d3d]",
        className
      )}
    >
      <span>{label}</span>
      <ExternalLink className="h-4 w-4" aria-hidden="true" />
    </a>
  );
}
