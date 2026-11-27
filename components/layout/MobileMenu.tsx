"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Compass } from "lucide-react";
import { HEADER_NAV_LINKS } from "@/data/navigation";

interface MobileMenuProps {
  currentPath?: string;
}

export function MobileMenu({ currentPath }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      window.addEventListener("keydown", onKeyDown);
    }
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-drawer"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5EAF2] bg-white text-[#001d3d] transition-colors hover:border-[#00b4d8] hover:text-[#023e8a]"
      >
        {isOpen ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Menu className="h-5 w-5" aria-hidden="true" />
        )}
      </button>

      {isOpen ? (
        <div
          id="mobile-navigation-drawer"
          className="fixed inset-x-0 top-[73px] z-50 border-b border-[#E5EAF2] bg-white px-4 py-5 shadow-xl sm:px-6"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {HEADER_NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? currentPath === "/"
                  : currentPath?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[#E0F7FC] text-[#001d3d]"
                      : "text-[#001d3d] hover:bg-[#F5F7FB] hover:text-[#023e8a]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-3 border-t border-[#E5EAF2] pt-3">
              <Link
                href="/credit-cards"
                onClick={() => setIsOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#023e8a] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#001d3d]"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Explore Credit Cards</span>
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
