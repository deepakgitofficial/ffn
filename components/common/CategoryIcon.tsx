import {
  Briefcase,
  CreditCard,
  Gauge,
  Landmark,
  LineChart,
  PieChart,
  PiggyBank,
  ShieldCheck,
  Smartphone,
  TrendingUp,
  Umbrella,
  Wallet,
} from "lucide-react";
import type { ServiceIconName } from "@/data/categories";

interface CategoryIconProps {
  name: ServiceIconName;
  className?: string;
}

const ICON_MAP = {
  "credit-card": CreditCard,
  landmark: Landmark,
  "line-chart": LineChart,
  wallet: Wallet,
  "shield-check": ShieldCheck,
  "trending-up": TrendingUp,
  "pie-chart": PieChart,
  briefcase: Briefcase,
  umbrella: Umbrella,
  gauge: Gauge,
  "piggy-bank": PiggyBank,
  smartphone: Smartphone,
} as const;

export function CategoryIcon({ name, className = "h-6 w-6" }: CategoryIconProps) {
  const Icon = ICON_MAP[name] ?? CreditCard;
  return <Icon className={className} aria-hidden="true" strokeWidth={1.9} />;
}
