export type AffiliateNetworkId =
  | "direct"
  | "gromo"
  | "referral"
  | "cuelinks"
  | "vcommission"
  | "earnkaro"
  | "impact";

export interface AffiliateNetworkConfig {
  id: AffiliateNetworkId;
  label: string;
  utmSource: string;
  utmMedium: string;
  subIdParam: string;
  preserveCleanUrl?: boolean;
}

/**
 * Centralized affiliate network configuration.
 * Replace placeholder base URLs and tracking parameters only with
 * authorized partner links from verified affiliate agreements.
 */
export const AFFILIATE_NETWORKS: Record<
  AffiliateNetworkId,
  AffiliateNetworkConfig
> = {
  direct: {
    id: "direct",
    label: "Direct Partner Program (Sample)",
    utmSource: "fincompass_india",
    utmMedium: "affiliate_discovery",
    subIdParam: "ref_id",
  },
  gromo: {
    id: "gromo",
    label: "GroMo Partner Network",
    utmSource: "fincompass_india",
    utmMedium: "affiliate_discovery",
    subIdParam: "ref_id",
    preserveCleanUrl: true,
  },
  referral: {
    id: "referral",
    label: "Direct Referral Link",
    utmSource: "fincompass_india",
    utmMedium: "referral",
    subIdParam: "ref_id",
    preserveCleanUrl: true,
  },
  cuelinks: {
    id: "cuelinks",
    label: "Affiliate Network A (Sample)",
    utmSource: "fincompass_india",
    utmMedium: "affiliate_network",
    subIdParam: "subid",
  },
  vcommission: {
    id: "vcommission",
    label: "Affiliate Network B (Sample)",
    utmSource: "fincompass_india",
    utmMedium: "affiliate_network",
    subIdParam: "p1",
  },
  earnkaro: {
    id: "earnkaro",
    label: "Referral Partner C (Sample)",
    utmSource: "fincompass_india",
    utmMedium: "referral",
    subIdParam: "r_id",
  },
  impact: {
    id: "impact",
    label: "Enterprise Network D (Sample)",
    utmSource: "fincompass_india",
    utmMedium: "partner",
    subIdParam: "subId1",
  },
};

export interface BuildAffiliateUrlParams {
  baseUrl: string;
  network: AffiliateNetworkId;
  productSlug: string;
  placement?: string;
}

/**
 * Append non-PII campaign attribution query parameters to an external partner URL.
 * Never embeds personal user identifiers or sensitive tracking tokens.
 */
export function buildTrackedAffiliateUrl({
  baseUrl,
  network,
  productSlug,
  placement = "listing",
}: BuildAffiliateUrlParams): string {
  const config = AFFILIATE_NETWORKS[network] || AFFILIATE_NETWORKS.direct;
  if (config.preserveCleanUrl) {
    return baseUrl;
  }
  try {
    const url = new URL(baseUrl);
    url.searchParams.set("utm_source", config.utmSource);
    url.searchParams.set("utm_medium", config.utmMedium);
    url.searchParams.set("utm_campaign", productSlug);
    url.searchParams.set(config.subIdParam, placement);
    return url.toString();
  } catch {
    return baseUrl;
  }
}
