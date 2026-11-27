import Link from "next/link";
import type { Metadata } from "next";
import { BookOpen, Eye, Scale, ShieldCheck } from "lucide-react";
import { buildPageMetadata, SITE_CONFIG } from "@/lib/seo";
import { Breadcrumb } from "@/components/common/Breadcrumb";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us — Independent Financial Discovery in India",
  description:
    "Learn about FinCompass India, our editorial methodology, affiliate transparency standards, and our commitment to clear financial product comparisons.",
  path: "/about",
});

const PILLARS = [
  {
    title: "Structured Product Discovery",
    description:
      "We organize 12 major Indian financial product categories so users can explore options without navigating fragmented jargon.",
    icon: Scale,
  },
  {
    title: "Clear Sponsored Labeling",
    description:
      "Sponsored placements and affiliate links are explicitly labeled and never represented as proof of product quality or regulatory endorsement.",
    icon: Eye,
  },
  {
    title: "Verify-First Information",
    description:
      "We encourage users to check official Key Fact Statements (KFS), MITC documents, and provider websites before submitting applications.",
    icon: BookOpen,
  },
  {
    title: "Privacy-Conscious Design",
    description:
      "We do not collect PAN, Aadhaar, income proofs, or bank credentials for browsing or comparing listings on this website.",
    icon: ShieldCheck,
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <Breadcrumb items={[{ label: "About Us" }]} />

      <section className="rounded-[24px] border border-[#E5EAF2] bg-white p-6 sm:p-10">
        <span className="inline-flex rounded-full bg-[#E0F7FC] px-3 py-1 text-xs font-semibold text-[#001d3d]">
          About {SITE_CONFIG.name}
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#001d3d] sm:text-4xl">
          Helping Consumers Discover Financial Products with Clarity
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#667085]">
          {SITE_CONFIG.name} is an independent financial product discovery and
          educational comparison platform focused on India. Our goal is to make
          it easier for individuals and small businesses to explore banking,
          credit cards, loans, investments, and insurance categories in one
          transparent interface.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-2xl border border-[#E5EAF2] bg-[#F5F7FB]/60 p-5"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E0F7FC] text-[#023e8a]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-3 text-base font-bold text-[#001d3d]">
                  {pillar.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#667085]">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 rounded-2xl border border-[#E5EAF2] bg-[#F8FAFC] p-6">
          <h2 className="text-lg font-bold text-[#001d3d]">
            How We Sustain This Platform
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#667085]">
            {SITE_CONFIG.name} participates in affiliate and referral programs.
            When visitors click certain outbound partner links or complete an
            eligible application on a provider&rsquo;s platform, we may earn a
            commission at no additional cost to the user. Our{" "}
            <Link
              href="/affiliate-disclosure"
              className="font-medium text-[#023e8a] underline"
            >
              Affiliate Disclosure
            </Link>{" "}
            and{" "}
            <Link
              href="/financial-disclaimer"
              className="font-medium text-[#023e8a] underline"
            >
              Financial Disclaimer
            </Link>{" "}
            explain our monetization and editorial boundaries in full.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#667085]">
            <strong>Important Regulatory Note:</strong> We are not a bank, NBFC,
            credit bureau, SEBI-registered investment adviser, or IRDAI-licensed
            insurance broker, nor are we approved or endorsed by any government
            or regulatory authority.
          </p>
        </div>
      </section>
    </div>
  );
}
