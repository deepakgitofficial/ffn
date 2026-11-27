import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import {
  FOOTER_CATEGORIES,
  FOOTER_IMPORTANT_LINKS,
  FOOTER_LEGAL_LINKS,
} from "@/data/navigation";
import { SITE_CONFIG } from "@/lib/seo";

export function Footer() {
  return (
    <footer className="border-t border-[#E5EAF2] bg-white text-[#667085]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* About Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#023e8a] text-white">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="8.5"
                    stroke="currentColor"
                    strokeWidth="1.9"
                  />
                  <path
                    d="M14.8 9.2l-1.7 4.9-4.9 1.7 1.7-4.9 4.9-1.7z"
                    fill="currentColor"
                  />
                </svg>
              </span>
              <span className="text-lg font-bold tracking-tight text-[#001d3d]">
                {SITE_CONFIG.name}
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-[#667085]">
              An independent India-focused financial product discovery and
              educational comparison platform. We help users explore banking,
              credit, investment, and insurance categories while encouraging
              direct verification of all terms with official providers.
            </p>
            <div className="mt-5 space-y-2 text-sm">
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#023e8a]" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="hover:text-[#023e8a]"
                >
                  {SITE_CONFIG.contactEmail}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#023e8a]" aria-hidden="true" />
                <span>{SITE_CONFIG.location}</span>
              </p>
            </div>
          </div>

          {/* Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold tracking-wide text-[#001d3d] uppercase">
              Product Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_CATEGORIES.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-[#023e8a]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Important Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold tracking-wide text-[#001d3d] uppercase">
              Important Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_IMPORTANT_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-[#023e8a]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Compliance */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold tracking-wide text-[#001d3d] uppercase">
              Legal &amp; Disclosures
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-[#023e8a]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 rounded-xl border border-[#E5EAF2] bg-[#F5F7FB] p-3 text-xs leading-relaxed text-[#667085]">
              Informational platform only. Not an RBI, SEBI, or IRDAI regulated
              entity. Always verify rates, fees, and eligibility with the
              official provider.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#E5EAF2] pt-6 text-xs text-[#667085] sm:flex-row sm:items-center">
          <p>
            &copy; {SITE_CONFIG.copyrightYear} {SITE_CONFIG.name}. All rights
            reserved.
          </p>
          <p>
            Affiliate relationships do not constitute endorsement or guarantee
            approval.
          </p>
        </div>
      </div>
    </footer>
  );
}
