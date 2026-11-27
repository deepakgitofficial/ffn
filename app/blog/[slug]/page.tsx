import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";
import { BLOG_ARTICLES, getBlogBySlug } from "@/data/blog";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumb } from "@/components/common/Breadcrumb";

export function generateStaticParams() {
  return BLOG_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogBySlug(slug);
  if (!article) {
    return buildPageMetadata({
      title: "Article Not Found",
      description: "The requested financial guide could not be found.",
      path: "/blog",
    });
  }

  return buildPageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/blog/${article.slug}`,
    keywords: [article.category, "Financial Guide India"],
    type: "article",
    publishedTime: article.publishedAt,
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getBlogBySlug(slug);
  if (!article) notFound();

  const otherArticles = BLOG_ARTICLES.filter((a) => a.slug !== article.slug).slice(
    0,
    2
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <Breadcrumb
        items={[
          { label: "Blog", href: "/blog" },
          { label: article.title },
        ]}
      />

      <article className="rounded-[24px] border border-[#E5EAF2] bg-white p-6 shadow-[0_4px_16px_rgba(16,24,40,0.03)] sm:p-10">
        <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#667085]">
          <span className="rounded-full bg-[#E0F7FC] px-3 py-1 font-semibold text-[#001d3d]">
            {article.category}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {article.readTime}
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            <time dateTime={article.publishedAt}>{article.publishedAt}</time>
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#001d3d] sm:text-4xl">
          {article.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#667085] sm:text-lg">
          {article.excerpt}
        </p>

        <div className="mt-8 space-y-8 border-t border-[#E5EAF2] pt-8">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl font-bold text-[#001d3d]">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-3 text-base leading-relaxed text-[#475467]">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              {section.bullets ? (
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#475467]">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-[#E5EAF2] bg-[#F5F7FB] p-5 text-xs leading-relaxed text-[#667085]">
          <strong className="font-semibold text-[#001d3d]">
            Educational Notice:
          </strong>{" "}
          This article is for general informational purposes only and does not
          constitute financial, investment, tax, or legal advice. Read our{" "}
          <Link
            href="/financial-disclaimer"
            className="font-medium text-[#023e8a] underline"
          >
            Financial Disclaimer
          </Link>{" "}
          and verify all product details with the provider.
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5EAF2] pt-6">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#475467] hover:text-[#001d3d]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to All Guides</span>
          </Link>
          <Link
            href={article.relatedCategoryHref}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#023e8a] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#001d3d]"
          >
            <span>{article.relatedCategoryLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </article>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-[#001d3d]">Continue Reading</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {otherArticles.map((item) => (
            <Link
              key={item.slug}
              href={`/blog/${item.slug}`}
              className="fintech-card p-5"
            >
              <span className="text-xs font-semibold text-[#001d3d]">
                {item.category}
              </span>
              <h3 className="mt-1 text-base font-bold text-[#001d3d]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs text-[#667085]">{item.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
