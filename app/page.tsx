import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { SectionHeading } from "@/components/common/SectionHeading";
import { HeroSection } from "@/components/home/HeroSection";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { BlogPreviewSection } from "@/components/home/BlogPreviewSection";
import { Newsletter } from "@/components/home/Newsletter";

export const metadata: Metadata = buildPageMetadata({
  title: "Discover & Compare Financial Products in India",
  description:
    "Explore credit cards, savings accounts, demat platforms, personal loans, mutual funds, and insurance options in India to make informed financial decisions.",
  path: "/",
  keywords: [
    "Best Credit Cards in India",
    "Best Savings Accounts in India",
    "Personal Loan Options in India",
    "Best Demat Account Platforms",
    "Mutual Fund Investment Platforms",
  ],
});

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <section id="services" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Financial Services"
            title="Explore Financial Categories"
            description="Filter across banking, credit & loans, investments, and insurance to discover options suited to your goals."
          />
          <ServicesGrid />
        </div>
      </section>

      <FeaturedProducts />
      <WhyChooseUs />
      <BlogPreviewSection />
      <Newsletter />
    </>
  );
}
