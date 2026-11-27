"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HEADER_NAV_LINKS } from "@/data/navigation";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5EAF2] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-xl focus-visible:outline-2"
          aria-label="FinCompass India Home"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#023e8a] text-white shadow-sm ring-2 ring-[#00b4d8]/35">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <circle
                cx="12"
                cy="12"
                r="8.5"
                stroke="currentColor"
                strokeWidth="1.9"
              />
              <path
                d="M14.8 9.2l-1.7 4.9-4.9 1.7 1.7-4.9 4.9-1.7z"
                fill="currentColor"
              />
            </svg>
          </span>
          <span className="flex flex-col">
            <span className="text-base font-bold tracking-tight text-[#001d3d] sm:text-lg">
              FinCompass
            </span>
            <span className="text-[11px] font-medium tracking-wide text-[#023e8a] uppercase">
              India Discovery
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {HEADER_NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#E0F7FC] text-[#001d3d]"
                    : "text-[#475467] hover:bg-[#F5F7FB] hover:text-[#001d3d]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/credit-cards"
            className="hidden rounded-xl bg-[#023e8a] px-4 py-2 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#001d3d] sm:inline-flex"
          >
            Compare Cards
          </Link>
          <MobileMenu currentPath={pathname} />
        </div>
      </div>
    </header>
  );
}
