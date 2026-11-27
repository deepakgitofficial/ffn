import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import {
  PRIMARY_CATEGORIES,
  type CategoryFaq,
  type PrimaryCategorySlug,
} from "@/data/categories";
import { buildFaqJsonLd } from "@/lib/seo";

interface CategoryFaqSectionProps {
  faqs: CategoryFaq[];
  relatedCategories: PrimaryCategorySlug[];
}

export function CategoryFaqSection({
  faqs,
  relatedCategories,
}: CategoryFaqSectionProps) {
  const faqJsonLd = buildFaqJsonLd(faqs);

  return (
    <div className="mt-14 space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <section aria-labelledby="category-faqs-heading">
        <h2
          id="category-faqs-heading"
          className="text-2xl font-bold tracking-tight text-[#001d3d]"
        >
          Frequently Asked Questions
        </h2>
        <div className="mt-5 space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-[#E5EAF2] bg-white p-5 transition-colors open:border-[#00b4d8]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-[#001d3d]">
                <span>{faq.question}</span>
                <ChevronDown
                  className="h-5 w-5 shrink-0 text-[#667085] transition-transform group-open:rotate-180 group-open:text-[#023e8a]"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-[#667085]">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section aria-labelledby="related-categories-heading">
        <h2
          id="related-categories-heading"
          className="text-xl font-bold tracking-tight text-[#001d3d]"
        >
          Related Financial Categories
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {relatedCategories.map((slug) => {
            const cat = PRIMARY_CATEGORIES[slug];
            return (
              <Link
                key={slug}
                href={`/${cat.slug}`}
                className="fintech-card flex items-center justify-between p-5"
              >
                <div>
                  <h3 className="text-base font-bold text-[#001d3d]">
                    {cat.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-[#667085]">
                    {cat.seoDescription}
                  </p>
                </div>
                <ArrowRight
                  className="ml-3 h-4 w-4 shrink-0 text-[#023e8a]"
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
