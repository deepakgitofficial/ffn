export interface NavLinkItem {
  label: string;
  href: string;
}

export const HEADER_NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "Banking", href: "/banking" },
  { label: "Credit & Loans", href: "/loans" },
  { label: "Investments", href: "/investments" },
  { label: "Insurance", href: "/insurance" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

export const FOOTER_CATEGORIES: NavLinkItem[] = [
  { label: "Credit Cards", href: "/credit-cards" },
  { label: "Banking & Savings", href: "/banking" },
  { label: "Personal & Business Loans", href: "/loans" },
  { label: "Demat & Mutual Funds", href: "/investments" },
  { label: "Insurance Plans", href: "/insurance" },
];

export const FOOTER_IMPORTANT_LINKS: NavLinkItem[] = [
  { label: "About Us", href: "/about" },
  { label: "Financial Education Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
  { label: "Secured Credit Cards", href: "/credit-cards/secured-cards" },
  { label: "Credit Score Guide", href: "/loans/credit-score" },
];

export const FOOTER_LEGAL_LINKS: NavLinkItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Affiliate Disclosure", href: "/affiliate-disclosure" },
  { label: "Financial Disclaimer", href: "/financial-disclaimer" },
];
