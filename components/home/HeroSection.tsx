import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { SearchBar } from "@/components/common/SearchBar";

const POPULAR_SHORTCUTS = [
  { label: "Credit Cards", href: "/credit-cards" },
  { label: "Savings Account", href: "/banking/savings-account" },
  { label: "Personal Loans", href: "/loans/personal-loans" },
  { label: "Demat Account", href: "/investments/demat-account" },
  { label: "Mutual Funds", href: "/investments/mutual-funds" },
  { label: "Insurance", href: "/insurance" },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-[#E5EAF2] bg-gradient-to-b from-white via-[#F0FAFF] to-[#F5F7FB] py-14 sm:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#00b4d8]/50 bg-[#E0F7FC] px-3.5 py-1.5 text-xs font-semibold text-[#001d3d]">
            <Sparkles className="h-3.5 w-3.5 text-[#023e8a]" aria-hidden="true" />
            <span>Independent Financial Discovery Platform · India</span>
          </div>

          <h1 className="mt-5 text-3xl font-bold tracking-tight text-[#001d3d] sm:text-5xl sm:leading-[1.12]">
            Discover the Right Financial Products for Your Needs
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#667085] sm:text-lg">
            Explore financial products, compare available options, and discover
            services that help you make informed financial decisions.
          </p>

          <div className="mt-8 max-w-xl">
            <SearchBar />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="#services"
              className="inline-flex items-center gap-2 rounded-xl bg-[#023e8a] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#001d3d]"
            >
              <span>Explore Products</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 rounded-xl border border-[#E5EAF2] bg-white px-5 py-3 text-sm font-semibold text-[#001d3d] transition-colors hover:border-[#00b4d8] hover:text-[#023e8a]"
            >
              <span>Read Financial Guides</span>
            </Link>
          </div>

          <div className="mt-8">
            <p className="text-xs font-semibold tracking-wide text-[#667085] uppercase">
              Popular Categories
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {POPULAR_SHORTCUTS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-full border border-[#E5EAF2] bg-white px-3.5 py-1.5 text-xs font-medium text-[#475467] transition-colors hover:border-[#023e8a] hover:text-[#023e8a]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-lg rounded-[24px] border border-[#E5EAF2] bg-white p-3 shadow-[0_16px_40px_rgba(16,24,40,0.06)]">
            <Image
              src="/images/hero-fintech.svg"
              alt="Illustration of financial product discovery dashboard showing cards, comparison bars, and verified checklist items"
              width={640}
              height={480}
              priority
              unoptimized
              className="h-auto w-full rounded-[18px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
