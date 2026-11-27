import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { BLOG_ARTICLES } from "@/data/blog";
import { SectionHeading } from "@/components/common/SectionHeading";

export function BlogPreviewSection() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Financial Education"
            title="Learn Before You Apply"
            description="Practical, jargon-free guides covering credit cards, savings vs fixed deposits, demat accounts, credit scores, and loan checklists in India."
            align="left"
          />
          <Link
            href="/blog"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#E5EAF2] bg-white px-4 py-2.5 text-sm font-semibold text-[#001d3d] transition-colors hover:border-[#00b4d8] hover:text-[#023e8a]"
          >
            <span>View All Articles</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {BLOG_ARTICLES.map((article) => (
            <article
              key={article.slug}
              className="fintech-card flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#667085]">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#E0F7FC] px-2.5 py-1 font-semibold text-[#001d3d]">
                    <BookOpen className="h-3 w-3" aria-hidden="true" />
                    {article.category}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {article.readTime}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold tracking-tight text-[#001d3d]">
                  <Link
                    href={`/blog/${article.slug}`}
                    className="hover:text-[#023e8a]"
                  >
                    {article.title}
                  </Link>
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#667085]">
                  {article.excerpt}
                </p>
              </div>

              <div className="mt-6 pt-2">
                <Link
                  href={`/blog/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#023e8a] hover:text-[#001d3d]"
                >
                  <span>Read Guide</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
