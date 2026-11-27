"use client";

import { useState, useMemo } from "react";
import { FINANCIAL_SERVICES, type FilterTabKey } from "@/data/categories";
import { CategoryTabs } from "./CategoryTabs";
import { ServiceCard } from "./ServiceCard";

export function ServicesGrid() {
  const [activeTab, setActiveTab] = useState<FilterTabKey>("all");

  const filteredServices = useMemo(() => {
    if (activeTab === "all") return FINANCIAL_SERVICES;
    return FINANCIAL_SERVICES.filter(
      (service) => service.filterGroup === activeTab
    );
  }, [activeTab]);

  return (
    <div>
      <div className="mt-8">
        <CategoryTabs activeTab={activeTab} onSelectTab={setActiveTab} />
      </div>

      <div
        role="tabpanel"
        aria-label="Financial service categories"
        className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {filteredServices.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </div>
  );
}
