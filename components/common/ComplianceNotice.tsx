import Link from "next/link";
import { Info, ShieldAlert } from "lucide-react";

interface ComplianceNoticeProps {
  variant?: "affiliate" | "legal-template";
}

export function ComplianceNotice({ variant = "affiliate" }: ComplianceNoticeProps) {
  if (variant === "legal-template") {
    return (
      <div
        role="note"
        className="mb-8 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-sm text-amber-950"
      >
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
        <p className="leading-relaxed">
          <strong>Editable Compliance Template:</strong> This page is a structured
          reference template aligned with general Indian legal principles (including
          DPDP Act, Consumer Protection norms, and ASCI guidelines). Have it
          reviewed and customized by a qualified Indian legal or compliance
          professional before production launch.
        </p>
      </div>
    );
  }

  return (
    <div
      role="note"
      className="flex items-start gap-2.5 rounded-2xl border border-[#E5EAF2] bg-white px-4 py-3 text-xs leading-relaxed text-[#667085]"
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#023e8a]" aria-hidden="true" />
      <p>
        <strong className="font-semibold text-[#001d3d]">Affiliate Disclosure:</strong>{" "}
        Some product links on this page are affiliate or referral links. We may earn
        a commission if you click or apply through partner links, at no extra cost to
        you. Sponsored placements are clearly labeled and do not constitute financial
        advice or approval guarantees.{" "}
        <Link
          href="/affiliate-disclosure"
          className="font-medium text-[#023e8a] underline underline-offset-2 hover:text-[#001d3d]"
        >
          Read full disclosure
        </Link>
        .
      </p>
    </div>
  );
}
