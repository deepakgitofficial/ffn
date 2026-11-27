import type { ReactNode } from "react";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ComplianceNotice } from "@/components/common/ComplianceNotice";

interface LegalPageLayoutProps {
  title: string;
  lastUpdated: string;
  intro: string;
  children: ReactNode;
}

export function LegalPageLayout({
  title,
  lastUpdated,
  intro,
  children,
}: LegalPageLayoutProps) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <Breadcrumb items={[{ label: title }]} />

      <ComplianceNotice variant="legal-template" />

      <article className="rounded-[24px] border border-[#E5EAF2] bg-white p-6 shadow-[0_2px_12px_rgba(16,24,40,0.03)] sm:p-10">
        <header className="border-b border-[#E5EAF2] pb-6">
          <p className="text-xs font-semibold tracking-wide text-[#001d3d] uppercase">
            Last Updated: {lastUpdated}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#001d3d] sm:text-4xl">
            {title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#667085]">
            {intro}
          </p>
        </header>

        <div className="mt-8 space-y-8 text-sm leading-relaxed text-[#475467] [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-[#001d3d] [&_p]:mt-2.5 [&_ul]:mt-2.5 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
          {children}
        </div>
      </article>
    </div>
  );
}
