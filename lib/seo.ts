import type { Metadata } from "next";

export const SITE_CONFIG = {
  name: "FinCompass India",
  tagline: "Discover & Compare Financial Products in India",
  description:
    "Explore financial products, compare available options, and discover banking, credit, investment, and insurance services across India.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://fincompass.example",
  locale: "en_IN",
  contactEmail: "hello@fincompass.example",
  location: "Bengaluru, Karnataka, India",
  copyrightYear: "2026",
} as const;

interface BuildMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
}

/**
 * Build consistent Next.js Metadata API objects with canonical URL,
 * Open Graph tags, and Twitter card metadata.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  type = "website",
  publishedTime,
}: BuildMetadataInput): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${SITE_CONFIG.url}${normalizedPath}`;

  return {
    title,
    description,
    keywords: [
      "Compare Financial Products in India",
      "Financial Products India",
      ...keywords,
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      locale: SITE_CONFIG.locale,
      type,
      ...(publishedTime ? { publishedTime } : {}),
      images: [
        {
          url: `${SITE_CONFIG.url}/images/og-cover.svg`,
          width: 1200,
          height: 630,
          alt: `${SITE_CONFIG.name} — ${title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_CONFIG.url}/images/og-cover.svg`],
    },
  };
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

/** Generate schema.org BreadcrumbList JSON-LD only from verified breadcrumb paths. */
export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: `${SITE_CONFIG.url}${item.href}` } : {}),
    })),
  };
}

/** Generate schema.org FAQPage JSON-LD for verified on-page FAQs. */
export function buildFaqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
