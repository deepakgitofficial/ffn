import type { Metadata } from "next";
import { buildPageMetadata, SITE_CONFIG } from "@/lib/seo";
import { LegalPageLayout } from "@/components/common/LegalPageLayout";

export const metadata: Metadata = buildPageMetadata({
  title: "Financial Disclaimer",
  description:
    "Important non-advisory, market risk, and regulatory non-affiliation disclosures for FinCompass India.",
  path: "/financial-disclaimer",
});

export default function FinancialDisclaimerPage() {
  return (
    <LegalPageLayout
      title="Financial Disclaimer"
      lastUpdated="November 2026"
      intro={`Please read this Financial Disclaimer carefully before using information or comparison tools on ${SITE_CONFIG.name}.`}
    >
      <section>
        <h2>1. Informational &amp; Educational Purpose Only</h2>
        <p>
          All articles, product summaries, FAQs, and comparison tables on{" "}
          {SITE_CONFIG.name} are published solely for general informational and
          educational purposes. Nothing on this website constitutes a
          solicitation, offer, or guarantee from any financial institution.
        </p>
      </section>

      <section>
        <h2>2. No Personalized Financial, Investment, Tax, or Legal Advice</h2>
        <p>
          We do not provide personalized financial planning, investment
          recommendations, credit counseling, tax advice, or legal advice. You
          should evaluate your own income, liquidity needs, risk tolerance, and
          obligations—and consult a qualified professional (such as a
          SEBI-registered investment adviser or Chartered Accountant) where
          appropriate.
        </p>
      </section>

      <section>
        <h2>3. Regulatory Non-Affiliation</h2>
        <p>
          {SITE_CONFIG.name} is not a bank, Non-Banking Financial Company
          (NBFC), stockbroker, mutual fund distributor, or insurance broker. We
          are not regulated, licensed, approved, or endorsed by the Reserve Bank
          of India (RBI), the Securities and Exchange Board of India (SEBI), the
          Insurance Regulatory and Development Authority of India (IRDAI), or
          any government body.
        </p>
      </section>

      <section>
        <h2>4. Market Risks &amp; Changing Terms</h2>
        <ul>
          <li>
            Investments in securities markets and mutual funds are subject to
            market risks; read all scheme-related documents carefully before
            investing. Past performance is not indicative of future results.
          </li>
          <li>
            Insurance is the subject matter of solicitation; review full policy
            wordings, waiting periods, and exclusions with the IRDAI-licensed
            insurer.
          </li>
          <li>
            Loan interest rates, credit card charges, and deposit rates change
            periodically. Always verify current terms directly with the
            provider before applying.
          </li>
        </ul>
      </section>
    </LegalPageLayout>
  );
}
