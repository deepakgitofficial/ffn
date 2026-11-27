import type { Metadata } from "next";
import { buildPageMetadata, SITE_CONFIG } from "@/lib/seo";
import { LegalPageLayout } from "@/components/common/LegalPageLayout";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Learn how FinCompass India handles minimal contact/newsletter data, affiliate click telemetry, cookies, and user rights aligned with Indian data protection principles.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      lastUpdated="November 2026"
      intro={`This Privacy Policy template describes how ${SITE_CONFIG.name} collects, uses, stores, and protects limited personal data when you use our financial product discovery website in India, structured with the Digital Personal Data Protection Act, 2023 (DPDP Act) in mind.`}
    >
      <section>
        <h2>1. Information Collected</h2>
        <p>
          We minimize data collection and do not require account registration,
          PAN, Aadhaar, bank account numbers, or income documents to browse
          financial product comparisons. Information you may voluntarily provide
          includes:
        </p>
        <ul>
          <li>
            Email address and explicit consent record when subscribing to our
            educational newsletter.
          </li>
          <li>
            Name, email address, subject, and inquiry text submitted via our
            Contact Us form.
          </li>
          <li>
            Basic technical request metadata (such as browser type or page URL)
            needed to deliver the website securely.
          </li>
        </ul>
      </section>

      <section>
        <h2>2. Purpose of Data Collection</h2>
        <p>Personal data is processed strictly for specified, lawful purposes:</p>
        <ul>
          <li>Sending educational digests to users who opt in explicitly.</li>
          <li>Responding to user inquiries, corrections, or grievance requests.</li>
          <li>Maintaining platform security, preventing abuse, and diagnosing errors.</li>
        </ul>
      </section>

      <section>
        <h2>3. Cookies and Tracking Technologies</h2>
        <p>
          Essential technical storage may be used for core site functionality.
          Non-essential analytics or preference cookies, if enabled in
          production, must only be activated after obtaining clear, affirmative
          user consent via an Indian-compliant consent banner.
        </p>
      </section>

      <section>
        <h2>4. Third-Party Services &amp; Affiliate Tracking</h2>
        <p>
          When you click a &ldquo;Visit Provider&rdquo; or affiliate link, you
          are redirected to an external bank, financial institution, or affiliate
          network website. Those third parties may place their own cookies or
          tracking parameters to attribute referrals, governed solely by their
          respective privacy policies.
        </p>
      </section>

      <section>
        <h2>5. Analytics</h2>
        <p>
          Outbound affiliate button clicks use privacy-conscious, aggregate
          event telemetry (product identifier, placement, and campaign network)
          without storing personal identifiers or cross-site behavioral profiles.
        </p>
      </section>

      <section>
        <h2>6. Data Retention &amp; Security</h2>
        <p>
          We retain voluntary contact and subscription records only for as long
          as needed to fulfill the stated purpose or until you withdraw consent,
          unless longer retention is required under applicable Indian law.
          Reasonable technical and organizational safeguards (HTTPS encryption in
          transit, strict input validation, and access controls) are used to
          protect data.
        </p>
      </section>

      <section>
        <h2>7. Your Rights (Data Principal Rights)</h2>
        <p>
          Subject to applicable provisions of Indian data protection law, you
          may request access to a summary of personal data processed, correction
          or updating of inaccurate data, erasure of personal data, withdrawal
          of previously given consent, or grievance redressal.
        </p>
      </section>

      <section>
        <h2>8. Contact Information &amp; Policy Updates</h2>
        <p>
          To exercise your data rights or raise a privacy grievance, contact us
          at{" "}
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="font-medium text-[#023e8a] underline"
          >
            {SITE_CONFIG.contactEmail}
          </a>
          . We may revise this template periodically; updates will carry a new
          &ldquo;Last Updated&rdquo; date on this page.
        </p>
      </section>
    </LegalPageLayout>
  );
}
