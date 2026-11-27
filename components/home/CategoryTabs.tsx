"use client";

import {
  CATEGORY_FILTER_TABS,
  type FilterTabKey,
} from "@/data/categories";

interface CategoryTabsProps {
  activeTab: FilterTabKey;
  onSelectTab: (tab: FilterTabKey) => void;
}

export function CategoryTabs({ activeTab, onSelectTab }: CategoryTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter financial services by category"
      className="flex flex-wrap items-center justify-center gap-2"
    >
      {CATEGORY_FILTER_TABS.map((tab) => {
        const isSelected = activeTab === tab.key;
        return (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onSelectTab(tab.key)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${
              isSelected
                ? "bg-[#023e8a] text-white shadow-sm"
                : "border border-[#E5EAF2] bg-white text-[#475467] hover:border-[#00b4d8] hover:text-[#001d3d]"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
