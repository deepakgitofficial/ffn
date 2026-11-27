import type { Metadata } from "next";
import { Mail, MapPin, ShieldAlert } from "lucide-react";
import { buildPageMetadata, SITE_CONFIG } from "@/lib/seo";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ContactForm } from "@/components/common/ContactForm";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us",
  description:
    "Reach out to FinCompass India for editorial corrections, privacy inquiries, or affiliate partnership questions.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <Breadcrumb items={[{ label: "Contact Us" }]} />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-[24px] border border-[#E5EAF2] bg-white p-6 sm:p-8">
            <span className="inline-flex rounded-full bg-[#E0F7FC] px-3 py-1 text-xs font-semibold text-[#001d3d]">
              Get in Touch
            </span>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#001d3d]">
              Contact Us
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#667085]">
              Have feedback about a product listing, want to report outdated
              information, or have a data privacy question? Reach us via email
              or the inquiry form.
            </p>

            <div className="mt-6 space-y-4 text-sm text-[#475467]">
              <div className="flex items-start gap-3">
                <Mail
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#023e8a]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold text-[#001d3d]">Editorial &amp; Support</p>
                  <a
                    href={`mailto:${SITE_CONFIG.contactEmail}`}
                    className="text-[#023e8a] hover:underline"
                  >
                    {SITE_CONFIG.contactEmail}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#023e8a]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-semibold text-[#001d3d]">Office Region</p>
                  <p>{SITE_CONFIG.location}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-xs leading-relaxed text-amber-950">
              <ShieldAlert
                className="mt-0.5 h-4 w-4 shrink-0 text-amber-700"
                aria-hidden="true"
              />
              <p>
                For security, never share OTPs, card numbers, PAN, Aadhaar, or
                banking passwords with anyone. We never contact users asking for
                application fees or credentials.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-[24px] border border-[#E5EAF2] bg-white p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#001d3d]">
              Send an Inquiry
            </h2>
            <p className="mt-1 mb-6 text-sm text-[#667085]">
              We only collect the contact details you submit below to reply to
              your message.
            </p>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
