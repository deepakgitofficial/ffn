import type { Metadata } from "next";
import { buildPageMetadata, SITE_CONFIG } from "@/lib/seo";
import { LegalPageLayout } from "@/components/common/LegalPageLayout";

export const metadata: Metadata = buildPageMetadata({
  title: "Affiliate Disclosure",
  description:
    "Transparent disclosure explaining how FinCompass India uses affiliate links, sponsored placement labels, and partner referrals.",
  path: "/affiliate-disclosure",
});

export default function AffiliateDisclosurePage() {
  return (
    <LegalPageLayout
      title="Affiliate Disclosure"
      lastUpdated="November 2026"
      intro={`Transparency is central to ${SITE_CONFIG.name}. This disclosure explains how we participate in affiliate marketing and referral programs in alignment with Indian consumer protection and ASCI disclosure principles.`}
    >
      <section>
        <h2>1. Participation in Affiliate Marketing Programs</h2>
        <p>
          {SITE_CONFIG.name} participates in affiliate marketing and referral
          partnerships with financial service platforms and affiliate networks.
          Outbound links marked as affiliate or partner links may carry
          campaign attribution parameters.
        </p>
      </section>

      <section>
        <h2>2. How We Earn Revenue</h2>
        <p>
          When you click certain links on our website or apply for/open an
          account or financial product through a partner link, we may earn a
          referral fee or commission at no additional cost to you.
        </p>
      </section>

      <section>
        <h2>3. Editorial Independence &amp; Sponsored Placements</h2>
        <ul>
          <li>
            Affiliate commissions fund the operation of this website, but a
            commission relationship must never be interpreted as proof of
            product quality, suitability, or endorsement.
          </li>
          <li>
            Paid or prioritized commercial placements are explicitly labeled as{" "}
            <strong>Sponsored Placement</strong> to distinguish them clearly
            from <strong>Organic Listings</strong>.
          </li>
          <li>
            All outbound affiliate links carry appropriate HTML link attributes (
            <code>rel=&quot;sponsored noopener noreferrer&quot;</code>).
          </li>
        </ul>
      </section>

      <section>
        <h2>4. Independent Verification &amp; No Approval Guarantee</h2>
        <p>
          Before making any financial commitment, independently verify fees,
          interest rates, risks, and Key Fact Statements (KFS) directly on the
          provider&rsquo;s official website. Clicking an affiliate link does not
          guarantee loan sanction, card approval, or policy issuance.
        </p>
      </section>
    </LegalPageLayout>
  );
}
