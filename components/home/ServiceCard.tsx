import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { FinancialServiceCard } from "@/data/categories";
import { CategoryIcon } from "@/components/common/CategoryIcon";

interface ServiceCardProps {
  service: FinancialServiceCard;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="fintech-card group flex flex-col justify-between p-6">
      <div>
        <div
          className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${service.iconBg} ${service.iconColor}`}
        >
          <CategoryIcon name={service.icon} className="h-6 w-6" />
        </div>

        <h3 className="mt-5 text-lg font-bold tracking-tight text-[#001d3d]">
          {service.title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[#667085]">
          {service.description}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between pt-2">
        <Link
          href={service.href}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#023e8a] transition-colors group-hover:text-[#001d3d]"
        >
          <span>Explore Options</span>
        </Link>

        <Link
          href={service.href}
          aria-label={`Explore ${service.title} options`}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E5EAF2] bg-[#F5F7FB] text-[#023e8a] transition-all group-hover:border-[#00b4d8] group-hover:bg-[#023e8a] group-hover:text-white"
        >
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
