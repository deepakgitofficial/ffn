"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Search, X } from "lucide-react";
import { FINANCIAL_SERVICES } from "@/data/categories";
import { AFFILIATE_PRODUCTS } from "@/data/products";
import { BLOG_ARTICLES } from "@/data/blog";

interface SearchResultItem {
  id: string;
  title: string;
  subtitle: string;
  kind: "Service" | "Product" | "Guide";
  href: string;
}

interface SearchBarProps {
  placeholder?: string;
  initialQuery?: string;
}

export function SearchBar({
  placeholder = "Search credit cards, savings accounts, loans, mutual funds...",
  initialQuery = "",
}: SearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const searchableIndex = useMemo<SearchResultItem[]>(() => {
    const serviceItems: SearchResultItem[] = FINANCIAL_SERVICES.map((service) => ({
      id: `service-${service.id}`,
      title: service.title,
      subtitle: service.description,
      kind: "Service",
      href: service.href,
    }));

    const productItems: SearchResultItem[] = AFFILIATE_PRODUCTS.map((product) => ({
      id: `product-${product.id}`,
      title: product.name,
      subtitle: `${product.provider} · ${product.category}`,
      kind: "Product",
      href: `/${product.categorySlug}/${product.slug}`,
    }));

    const blogItems: SearchResultItem[] = BLOG_ARTICLES.map((post) => ({
      id: `blog-${post.slug}`,
      title: post.title,
      subtitle: `${post.category} · ${post.readTime}`,
      kind: "Guide",
      href: `/blog/${post.slug}`,
    }));

    return [...serviceItems, ...productItems, ...blogItems];
  }, []);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return [];
    return searchableIndex
      .filter(
        (item) =>
          item.title.toLowerCase().includes(trimmed) ||
          item.subtitle.toLowerCase().includes(trimmed) ||
          item.kind.toLowerCase().includes(trimmed)
      )
      .slice(0, 6);
  }, [query, searchableIndex]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      router.push("/#services");
      return;
    }
    setIsOpen(false);
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  }

  return (
    <div ref={containerRef} className="relative w-full">
      <form
        onSubmit={handleSubmit}
        role="search"
        aria-label="Search financial products and guides"
        className="flex w-full items-center gap-2 rounded-2xl border border-[#E5EAF2] bg-white p-1.5 shadow-[0_6px_20px_rgba(16,24,40,0.05)] transition-colors focus-within:border-[#023e8a]"
      >
        <Search className="ml-3 h-5 w-5 shrink-0 text-[#667085]" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder={placeholder}
          aria-label="Search financial products"
          className="w-full bg-transparent py-2.5 text-sm text-[#001d3d] placeholder:text-[#98A2B3] focus:outline-none sm:text-base"
        />
        {query ? (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setIsOpen(false);
            }}
            aria-label="Clear search"
            className="rounded-lg p-1.5 text-[#667085] hover:bg-[#F5F7FB] hover:text-[#001d3d]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : null}
        <button
          type="submit"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#023e8a] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#001d3d]"
        >
          <span>Search</span>
        </button>
      </form>

      {isOpen && query.trim().length > 0 ? (
        <div
          role="region"
          aria-label="Search suggestions"
          className="absolute right-0 left-0 z-30 mt-2 overflow-hidden rounded-2xl border border-[#E5EAF2] bg-white shadow-xl"
        >
          {results.length > 0 ? (
            <ul className="divide-y divide-[#F1F4F9]">
              {results.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-[#F5F7FB]"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="truncate text-sm font-semibold text-[#001d3d]">
                          {item.title}
                        </span>
                        <span className="shrink-0 rounded-full bg-[#E0F7FC] px-2 py-0.5 text-[11px] font-medium text-[#001d3d]">
                          {item.kind}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-xs text-[#667085]">
                        {item.subtitle}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#023e8a]" aria-hidden="true" />
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={`/search?q=${encodeURIComponent(query.trim())}`}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-1.5 bg-[#F8FAFC] px-4 py-2.5 text-xs font-semibold text-[#023e8a] hover:bg-[#E0F7FC]"
                >
                  <span>View all matching results for &ldquo;{query.trim()}&rdquo;</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          ) : (
            <div className="px-4 py-4 text-sm text-[#667085]">
              No exact matches found. Press Enter to view search options or browse our{" "}
              <Link
                href="/#services"
                onClick={() => setIsOpen(false)}
                className="font-medium text-[#023e8a] underline"
              >
                financial categories
              </Link>
              .
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
