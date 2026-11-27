import {
  BookOpenCheck,
  Compass,
  RefreshCw,
  Scale,
  Smile,
} from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";

const REASONS = [
  {
    title: "Easy Product Discovery",
    description:
      "Browse 12 core Indian financial categories from one structured hub without clutter or aggressive pop-ups.",
    icon: Compass,
  },
  {
    title: "Transparent Comparisons",
    description:
      "Side-by-side feature, fee-checkpoint, and terms visibility with clearly labeled sponsored vs organic listings.",
    icon: Scale,
  },
  {
    title: "Research-Based Information",
    description:
      "Guides highlight official disclosures like Key Fact Statements (KFS), MITC, and regulatory registration checks.",
    icon: BookOpenCheck,
  },
  {
    title: "Updated Product Information",
    description:
      "Structured around direct provider verification so you always confirm live rates, charges, and eligibility at the source.",
    icon: RefreshCw,
  },
  {
    title: "User-Friendly Experience",
    description:
      "Clean, responsive, keyboard-accessible comparison tools built for desktop, tablet, and mobile screens.",
    icon: Smile,
  },
];

export function WhyChooseUs() {
  return (
    <section className="border-y border-[#E5EAF2] bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Approach"
          title="Why Choose FinCompass India?"
          description="Built for clarity and informed decision-making—never overstated claims or hidden monetization."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((reason) => {
            const Icon = reason.icon;
            return (
              <div
                key={reason.title}
                className="rounded-[18px] border border-[#E5EAF2] bg-[#F5F7FB]/60 p-6 transition-colors hover:border-[#00b4d8] hover:bg-white"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E0F7FC] text-[#023e8a]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-base font-bold text-[#001d3d]">
                  {reason.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#667085]">
                  {reason.description}
                </p>
              </div>
            );
          })}

          <div className="flex flex-col justify-center rounded-[18px] border border-dashed border-[#00b4d8] bg-[#E0F7FC]/50 p-6">
            <h3 className="text-base font-bold text-[#001d3d]">
              Independent &amp; Non-Advisory
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#475467]">
              FinCompass India is an independent educational and affiliate
              discovery platform. We are not a bank, lender, broker, insurer,
              or an RBI/SEBI/IRDAI-regulated or government-approved entity.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
