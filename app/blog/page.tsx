import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import type { Metadata } from "next";
import { BLOG_ARTICLES } from "@/data/blog";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumb } from "@/components/common/Breadcrumb";

export const metadata: Metadata = buildPageMetadata({
  title: "Financial Education Blog & Guides for India",
  description:
    "Read educational guides on choosing a credit card, savings account vs fixed deposit, demat accounts, credit scores, and personal loan checklists in India.",
  path: "/blog",
  keywords: [
    "Financial Education India",
    "Credit Score Guide India",
    "Demat Account Explained",
  ],
});

export default function BlogIndexPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <Breadcrumb items={[{ label: "Blog" }]} />

      <header className="rounded-[24px] border border-[#E5EAF2] bg-white p-6 sm:p-10">
        <span className="inline-flex rounded-full bg-[#E0F7FC] px-3 py-1 text-xs font-semibold text-[#001d3d]">
          Financial Education
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#001d3d] sm:text-4xl">
          Guides &amp; Financial Literacy
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#667085]">
          Clear, neutral explainers designed to help Indian consumers understand
          product terms, disclosures, and verification steps before applying.
        </p>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {BLOG_ARTICLES.map((article) => (
          <article
            key={article.slug}
            className="fintech-card flex flex-col justify-between p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs text-[#667085]">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#E0F7FC] px-2.5 py-1 font-semibold text-[#001d3d]">
                  <BookOpen className="h-3 w-3" aria-hidden="true" />
                  {article.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {article.readTime}
                </span>
              </div>
              <h2 className="mt-4 text-xl font-bold tracking-tight text-[#001d3d]">
                <Link
                  href={`/blog/${article.slug}`}
                  className="hover:text-[#023e8a]"
                >
                  {article.title}
                </Link>
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#667085]">
                {article.excerpt}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[#F1F4F9] pt-4 text-xs text-[#667085]">
              <time dateTime={article.publishedAt}>{article.publishedAt}</time>
              <Link
                href={`/blog/${article.slug}`}
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#023e8a] hover:text-[#001d3d]"
              >
                <span>Read Article</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
