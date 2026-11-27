import type { Metadata } from "next";
import { buildPageMetadata, SITE_CONFIG } from "@/lib/seo";
import { LegalPageLayout } from "@/components/common/LegalPageLayout";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions",
  description:
    "Website usage terms, third-party link rules, accuracy disclaimers, limitation of liability, and governing Indian law for FinCompass India.",
  path: "/terms-and-conditions",
});

export default function TermsAndConditionsPage() {
  return (
    <LegalPageLayout
      title="Terms & Conditions"
      lastUpdated="November 2026"
      intro={`By accessing or using ${SITE_CONFIG.name}, you agree to these Terms & Conditions template provisions. If you do not agree, please discontinue use of the website.`}
    >
      <section>
        <h2>1. Website Usage Terms &amp; User Responsibilities</h2>
        <p>
          This platform provides general discovery and educational comparisons
          of financial categories in India. You agree to use the website lawfully
          and not engage in automated scraping, denial-of-service attempts,
          fraudulent click activity, or misuse of contact forms.
        </p>
      </section>

      <section>
        <h2>2. Intellectual Property</h2>
        <p>
          All original text, layout structure, custom graphics, and brand assets
          on {SITE_CONFIG.name} remain the property of the website operator or
          respective licensors. Third-party provider names or trademarks belong
          to their respective owners and are used strictly for descriptive
          identification.
        </p>
      </section>

      <section>
        <h2>3. Third-Party Links</h2>
        <p>
          Our pages contain external affiliate and reference links to banks,
          NBFCs, brokers, insurers, and affiliate networks. We do not control
          third-party websites and are not responsible for their availability,
          security practices, or contract terms.
        </p>
      </section>

      <section>
        <h2>4. Product Information Accuracy &amp; Changes</h2>
        <p>
          Interest rates, fees, eligibility rules, and product features change
          frequently. Sample listings on this site are illustrative placeholders
          or summaries and may not reflect real-time changes. Always verify
          official terms, Key Fact Statements (KFS), and schedules of charges
          directly with the provider before applying.
        </p>
      </section>

      <section>
        <h2>5. No Guarantee of Financial Approval</h2>
        <p>
          Exploring or clicking a product listing on {SITE_CONFIG.name} does not
          pre-approve you or guarantee eligibility, credit limit, loan
          sanction, demat account opening, or insurance underwriting. Final
          decisions rest exclusively with the regulated provider.
        </p>
      </section>

      <section>
        <h2>6. Limitation of Liability</h2>
        <p>
          To the maximum extent permitted under Indian law, {SITE_CONFIG.name}{" "}
          and its operators shall not be liable for any direct, indirect,
          incidental, or consequential financial loss arising from reliance on
          informational content or transactions conducted on third-party sites.
        </p>
      </section>

      <section>
        <h2>7. Governing Law &amp; Jurisdiction</h2>
        <p>
          These Terms shall be governed by and construed in accordance with the
          laws of India. Disputes shall be subject to the exclusive jurisdiction
          of competent courts in India as designated by the operator before
          production launch.
        </p>
      </section>

      <section>
        <h2>8. Contact Information</h2>
        <p>
          Questions regarding these Terms may be directed to{" "}
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="font-medium text-[#023e8a] underline"
          >
            {SITE_CONFIG.contactEmail}
          </a>
          .
        </p>
      </section>
    </LegalPageLayout>
  );
}
