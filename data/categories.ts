export type FilterTabKey =
  | "all"
  | "banking"
  | "credit-loans"
  | "investments"
  | "insurance";

export type ServiceIconName =
  | "credit-card"
  | "landmark"
  | "line-chart"
  | "wallet"
  | "shield-check"
  | "trending-up"
  | "pie-chart"
  | "briefcase"
  | "umbrella"
  | "gauge"
  | "piggy-bank"
  | "smartphone";

export interface CategoryFilterTab {
  key: FilterTabKey;
  label: string;
}

export const CATEGORY_FILTER_TABS: CategoryFilterTab[] = [
  { key: "all", label: "All Services" },
  { key: "banking", label: "Banking" },
  { key: "credit-loans", label: "Credit & Loans" },
  { key: "investments", label: "Investments" },
  { key: "insurance", label: "Insurance" },
];

export interface FinancialServiceCard {
  id: string;
  title: string;
  description: string;
  href: string;
  filterGroup: Exclude<FilterTabKey, "all">;
  icon: ServiceIconName;
  iconBg: string;
  iconColor: string;
}

/**
 * The 12 primary financial service cards displayed on the homepage.
 */
export const FINANCIAL_SERVICES: FinancialServiceCard[] = [
  {
    id: "credit-cards",
    title: "Credit Cards",
    description:
      "Explore cashback, rewards, travel and lifestyle credit card offers.",
    href: "/credit-cards",
    filterGroup: "credit-loans",
    icon: "credit-card",
    iconBg: "bg-indigo-50",
    iconColor: "text-indigo-600",
  },
  {
    id: "savings-account",
    title: "Savings Account",
    description:
      "Find digital and traditional savings accounts for everyday banking.",
    href: "/banking/savings-account",
    filterGroup: "banking",
    icon: "landmark",
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },
  {
    id: "demat-account",
    title: "Demat Account",
    description:
      "Discover platforms to open a demat and trading account.",
    href: "/investments/demat-account",
    filterGroup: "investments",
    icon: "line-chart",
    iconBg: "bg-violet-50",
    iconColor: "text-violet-600",
  },
  {
    id: "personal-loans",
    title: "Personal Loans",
    description:
      "Compare personal loan options, rates, fees and eligibility.",
    href: "/loans/personal-loans",
    filterGroup: "credit-loans",
    icon: "wallet",
    iconBg: "bg-sky-50",
    iconColor: "text-sky-600",
  },
  {
    id: "secured-cards",
    title: "Secured Cards",
    description:
      "Explore credit-building cards backed by a deposit or fixed deposit.",
    href: "/credit-cards/secured-cards",
    filterGroup: "credit-loans",
    icon: "shield-check",
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
  },
  {
    id: "investments",
    title: "Investments",
    description:
      "Explore investment platforms and products for your financial goals.",
    href: "/investments",
    filterGroup: "investments",
    icon: "trending-up",
    iconBg: "bg-teal-50",
    iconColor: "text-teal-600",
  },
  {
    id: "mutual-funds",
    title: "Mutual Funds",
    description:
      "Discover mutual fund platforms and learn about fund choices.",
    href: "/investments/mutual-funds",
    filterGroup: "investments",
    icon: "pie-chart",
    iconBg: "bg-rose-50",
    iconColor: "text-rose-600",
  },
  {
    id: "business-loans",
    title: "Business Loans",
    description:
      "Find financing options to support business growth and cash flow.",
    href: "/loans/business-loans",
    filterGroup: "credit-loans",
    icon: "briefcase",
    iconBg: "bg-orange-50",
    iconColor: "text-orange-600",
  },
  {
    id: "insurance",
    title: "Insurance",
    description:
      "Explore insurance options for protection and peace of mind.",
    href: "/insurance",
    filterGroup: "insurance",
    icon: "umbrella",
    iconBg: "bg-cyan-50",
    iconColor: "text-cyan-600",
  },
  {
    id: "credit-score",
    title: "Credit Score",
    description:
      "Check and understand your credit profile with available services.",
    href: "/loans/credit-score",
    filterGroup: "credit-loans",
    icon: "gauge",
    iconBg: "bg-purple-50",
    iconColor: "text-purple-600",
  },
  {
    id: "fixed-deposits",
    title: "Fixed Deposits",
    description:
      "Explore fixed deposit options, rates, tenure and payout choices.",
    href: "/banking/fixed-deposits",
    filterGroup: "banking",
    icon: "piggy-bank",
    iconBg: "bg-lime-50",
    iconColor: "text-lime-600",
  },
  {
    id: "upi-payments",
    title: "UPI & Payments",
    description:
      "Discover payment apps and digital banking services.",
    href: "/banking/upi-payments",
    filterGroup: "banking",
    icon: "smartphone",
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
  },
];

export type PrimaryCategorySlug =
  | "banking"
  | "credit-cards"
  | "loans"
  | "investments"
  | "insurance";

export interface CategoryFaq {
  question: string;
  answer: string;
}

export interface SubCategoryMeta {
  slug: string;
  parentCategory: PrimaryCategorySlug;
  title: string;
  heading: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  keywords: string[];
  faqs: CategoryFaq[];
}

export interface PrimaryCategoryMeta {
  slug: PrimaryCategorySlug;
  title: string;
  heading: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  keywords: string[];
  relatedCategories: PrimaryCategorySlug[];
  subCategories: string[];
  faqs: CategoryFaq[];
}

export const PRIMARY_CATEGORIES: Record<
  PrimaryCategorySlug,
  PrimaryCategoryMeta
> = {
  banking: {
    slug: "banking",
    title: "Banking",
    heading: "Banking Products & Accounts in India",
    seoTitle: "Best Savings Accounts, Fixed Deposits & Digital Banking in India",
    seoDescription:
      "Compare digital savings accounts, fixed deposits, and UPI payment services available in India. Review features and verify current terms directly with providers.",
    intro:
      "Explore everyday banking accounts, fixed deposit structures, and UPI-enabled digital payment apps designed for residents in India. Always confirm current interest rates, minimum balance rules, and DICGC deposit insurance coverage limits directly with the respective bank.",
    keywords: [
      "Best Savings Accounts in India",
      "Fixed Deposits India",
      "UPI Payment Apps India",
    ],
    relatedCategories: ["credit-cards", "investments", "loans"],
    subCategories: ["savings-account", "fixed-deposits", "upi-payments"],
    faqs: [
      {
        question: "Are bank deposits in India covered by deposit insurance?",
        answer:
          "Eligible deposits with scheduled banks in India are generally insured by DICGC up to the statutory limit per depositor per bank, subject to prevailing RBI and DICGC regulations. Verify coverage with your bank.",
      },
      {
        question: "What documents are usually needed for a digital savings account?",
        answer:
          "Indian banks typically require Aadhaar, PAN, and Video KYC (V-CIP) or branch verification to complete full KYC onboarding under RBI norms.",
      },
      {
        question: "Do savings account interest rates change over time?",
        answer:
          "Yes. Banks revise savings and fixed deposit interest slabs periodically. Always check the official bank website before opening an account.",
      },
    ],
  },
  "credit-cards": {
    slug: "credit-cards",
    title: "Credit Cards",
    heading: "Credit Cards & Secured Cards in India",
    seoTitle: "Best Credit Cards in India — Compare Features & Terms",
    seoDescription:
      "Discover cashback, rewards, travel, lifestyle, and FD-backed secured credit cards in India. Verify annual fees, APR, and eligibility directly with issuing banks.",
    intro:
      "Compare credit card categories in India—from everyday rewards and travel perks to FD-backed secured cards for building credit history. Check joining fees, annual fee waivers, finance charges, and issuer eligibility directly on the bank's official Key Fact Statement (KFS).",
    keywords: [
      "Best Credit Cards in India",
      "Secured Credit Cards India",
      "Compare Credit Cards India",
    ],
    relatedCategories: ["loans", "banking", "insurance"],
    subCategories: ["secured-cards"],
    faqs: [
      {
        question: "What is the difference between a regular and a secured credit card?",
        answer:
          "A regular credit card is unsecured and evaluated against income and credit history, whereas a secured card is issued against a lien-marked Fixed Deposit with the issuing bank.",
      },
      {
        question: "Where should I verify credit card fees and interest charges?",
        answer:
          "Always review the issuing bank's Most Important Terms and Conditions (MITC) and Key Fact Statement (KFS) for current annual fees, late payment slabs, and finance charges.",
      },
      {
        question: "Does checking options here guarantee credit card approval?",
        answer:
          "No. Card issuance and credit limits are solely at the discretion of the issuing bank after KYC, income, and credit bureau checks.",
      },
    ],
  },
  loans: {
    slug: "loans",
    title: "Credit & Loans",
    heading: "Personal Loans, Business Loans & Credit Score Services",
    seoTitle: "Personal Loan Options & Credit Services in India",
    seoDescription:
      "Explore personal loan options, MSME business financing, and credit score monitoring services in India. Verify interest rates, processing fees, and RBI-regulated lender details.",
    intro:
      "Review loan categories and credit bureau check services available across India. Before submitting a formal loan application, confirm whether the lender is an RBI-regulated bank or NBFC and carefully read the Key Fact Statement (KFS) including APR, processing charges, and foreclosure clauses.",
    keywords: [
      "Personal Loan Options in India",
      "Business Loans India",
      "Credit Score Check India",
    ],
    relatedCategories: ["credit-cards", "banking", "insurance"],
    subCategories: ["personal-loans", "business-loans", "credit-score"],
    faqs: [
      {
        question: "What is a Key Fact Statement (KFS) for loans in India?",
        answer:
          "Under RBI digital lending and transparency guidelines, regulated lenders provide a standardized KFS summarizing the Annual Percentage Rate (APR), processing fees, tenure, and penal charges prior to loan execution.",
      },
      {
        question: "Does checking my own credit score reduce it?",
        answer:
          "Checking your personal credit report directly with a licensed credit bureau or authorized consumer portal is typically treated as a soft inquiry and does not impact your score.",
      },
      {
        question: "How can I avoid unauthorized lending apps?",
        answer:
          "Verify that the lending entity and its Lending Service Provider (LSP) are clearly disclosed and regulated by the Reserve Bank of India (RBI).",
      },
    ],
  },
  investments: {
    slug: "investments",
    title: "Investments",
    heading: "Demat Accounts, Mutual Funds & Investment Platforms",
    seoTitle: "Best Demat Account & Mutual Fund Platforms in India",
    seoDescription:
      "Discover demat account providers and mutual fund investment platforms in India. Learn about account charges, SEBI registration, and market risks before investing.",
    intro:
      "Explore investment platforms for equities, ETFs, and mutual funds in India. This platform provides general informational comparisons only and does not offer investment advice. Always verify SEBI registration of brokers/intermediaries and read scheme documents carefully—investments are subject to market risks.",
    keywords: [
      "Best Demat Account Platforms",
      "Mutual Fund Investment Platforms",
      "SEBI Registered Platforms India",
    ],
    relatedCategories: ["banking", "insurance", "credit-cards"],
    subCategories: ["demat-account", "mutual-funds"],
    faqs: [
      {
        question: "What is the difference between a Demat account and a Trading account?",
        answer:
          "A Demat account holds securities in electronic form with CDSL or NSDL, while a Trading account is used to place buy and sell orders on exchanges like NSE or BSE.",
      },
      {
        question: "What are Direct vs Regular mutual fund plans?",
        answer:
          "Direct plans are bought directly from the AMC or direct-plan platforms without distributor commissions, while Regular plans include distributor trail commissions reflected in a higher expense ratio.",
      },
      {
        question: "Does FinCompass India recommend specific mutual funds or stocks?",
        answer:
          "No. We are not a SEBI-registered investment adviser. All information is strictly educational; consult a SEBI-registered investment adviser for personalized advice.",
      },
    ],
  },
  insurance: {
    slug: "insurance",
    title: "Insurance",
    heading: "Health, Term Life & General Insurance Discovery in India",
    seoTitle: "Compare Insurance Options in India — Health & Term Life Guides",
    seoDescription:
      "Explore health insurance, term life cover, and protection plans in India. Review policy terms, waiting periods, and verify IRDAI-registered insurer details.",
    intro:
      "Understand protection categories across health insurance and term life insurance in India. Compare key structural checkpoints such as waiting periods, room rent limits, claim settlement disclosures, and policy exclusions directly in the insurer's official policy wording.",
    keywords: [
      "Health Insurance India",
      "Term Life Insurance India",
      "Compare Insurance Plans India",
    ],
    relatedCategories: ["investments", "banking", "loans"],
    subCategories: ["health-insurance", "term-life-insurance"],
    faqs: [
      {
        question: "What should I verify before buying health insurance in India?",
        answer:
          "Check the policy wording for pre-existing disease waiting periods, co-payment clauses, sub-limits, network hospital availability, and exclusions.",
      },
      {
        question: "Why should I verify insurer registration with IRDAI?",
        answer:
          "All insurance companies and licensed intermediaries operating in India must hold valid registration from the Insurance Regulatory and Development Authority of India (IRDAI).",
      },
    ],
  },
};

export const SUB_CATEGORIES: Record<string, SubCategoryMeta> = {
  "savings-account": {
    slug: "savings-account",
    parentCategory: "banking",
    title: "Savings Account",
    heading: "Savings Accounts in India",
    seoTitle: "Best Savings Accounts in India — Digital & Traditional Options",
    seoDescription:
      "Compare digital zero-balance and traditional savings accounts in India. Verify minimum balance rules, debit card fees, and current interest slabs with banks.",
    intro:
      "Explore digital and branch-backed savings accounts for daily payments, salary credits, and emergency reserves. Verify current interest rate slabs, average monthly balance requirements, and debit card charges directly with the bank.",
    keywords: ["Best Savings Accounts in India", "Digital Savings Account India"],
    faqs: PRIMARY_CATEGORIES.banking.faqs,
  },
  "fixed-deposits": {
    slug: "fixed-deposits",
    parentCategory: "banking",
    title: "Fixed Deposits",
    heading: "Fixed Deposits (FD) in India",
    seoTitle: "Fixed Deposit Options in India — Tenure & Payout Guide",
    seoDescription:
      "Explore bank and NBFC fixed deposit options in India, including cumulative vs non-cumulative payouts, premature withdrawal rules, and TDS basics.",
    intro:
      "Compare fixed deposit structures across tenures and payout frequencies (monthly, quarterly, or cumulative at maturity). Always confirm current interest rates, premature withdrawal penalties, and tax deduction (TDS) thresholds directly with the provider.",
    keywords: ["Fixed Deposits India", "FD Tenure Payout India"],
    faqs: PRIMARY_CATEGORIES.banking.faqs,
  },
  "upi-payments": {
    slug: "upi-payments",
    parentCategory: "banking",
    title: "UPI & Payments",
    heading: "UPI & Digital Payment Apps in India",
    seoTitle: "UPI & Digital Payment Services in India",
    seoDescription:
      "Discover NPCI-enabled UPI payment apps and digital banking tools in India for peer transfers, bill payments, and merchant checkout.",
    intro:
      "Discover UPI-powered apps and digital payment platforms supporting instant bank-to-bank transfers, RuPay credit card on UPI, and utility bill payments across India.",
    keywords: ["UPI Payment Apps India", "Digital Banking India"],
    faqs: PRIMARY_CATEGORIES.banking.faqs,
  },
  "secured-cards": {
    slug: "secured-cards",
    parentCategory: "credit-cards",
    title: "Secured Cards",
    heading: "FD-Backed Secured Credit Cards in India",
    seoTitle: "Secured Credit Cards in India — Build Credit Against FD",
    seoDescription:
      "Explore FD-backed secured credit cards in India for first-time borrowers and credit builders. Verify FD lock-in rules and issuer charges.",
    intro:
      "Secured credit cards are backed by a fixed deposit held with the issuing bank. They are commonly explored by first-time credit users or individuals rebuilding their credit profile, subject to issuer terms.",
    keywords: ["Secured Credit Cards India", "FD Credit Card India"],
    faqs: PRIMARY_CATEGORIES["credit-cards"].faqs,
  },
  "personal-loans": {
    slug: "personal-loans",
    parentCategory: "loans",
    title: "Personal Loans",
    heading: "Personal Loan Options in India",
    seoTitle: "Personal Loan Options in India — Compare Process & Checklists",
    seoDescription:
      "Compare personal loan options, processing fees, tenure choices, and eligibility checklists from regulated lenders in India.",
    intro:
      "Review unsecured personal loan offerings and learn what to check—APR, processing fees, prepayment rules, and lender registration—before applying.",
    keywords: ["Personal Loan Options in India", "Personal Loan Eligibility India"],
    faqs: PRIMARY_CATEGORIES.loans.faqs,
  },
  "business-loans": {
    slug: "business-loans",
    parentCategory: "loans",
    title: "Business Loans",
    heading: "Business Loans & MSME Financing in India",
    seoTitle: "Business Loans in India — Working Capital & Term Loan Options",
    seoDescription:
      "Explore working capital, term loan, and MSME business loan discovery options in India. Verify GST/ITR requirements and lender KFS.",
    intro:
      "Discover business loan categories for MSMEs, sole proprietors, and growing enterprises in India. Verify documentation requirements (GST filings, ITR, bank statements) and total borrowing cost directly with the lender.",
    keywords: ["Business Loans India", "MSME Financing India"],
    faqs: PRIMARY_CATEGORIES.loans.faqs,
  },
  "credit-score": {
    slug: "credit-score",
    parentCategory: "loans",
    title: "Credit Score",
    heading: "Credit Score & Credit Report Services in India",
    seoTitle: "Check & Understand Your Credit Score in India",
    seoDescription:
      "Learn how CIBIL, Experian, Equifax, and CRIF High Mark credit scores work in India and discover authorized report check portals.",
    intro:
      "Understand how RBI-licensed Credit Information Companies (CIBIL, Experian, Equifax, CRIF High Mark) compile your credit report and what factors influence your score over time.",
    keywords: ["Credit Score India", "Credit Report Check India"],
    faqs: PRIMARY_CATEGORIES.loans.faqs,
  },
  "demat-account": {
    slug: "demat-account",
    parentCategory: "investments",
    title: "Demat Account",
    heading: "Demat & Trading Account Platforms in India",
    seoTitle: "Best Demat Account Platforms in India — Compare Charges",
    seoDescription:
      "Discover SEBI-registered stockbroker platforms to open a demat and trading account in India. Verify AMC, brokerage, and DP charges directly.",
    intro:
      "Compare demat and trading platform features including account opening workflow, Annual Maintenance Charges (AMC), brokerage structure, and depository support (CDSL/NSDL). Verify current SEBI registration and tariff sheets directly with the broker.",
    keywords: ["Best Demat Account Platforms", "Demat Account India"],
    faqs: PRIMARY_CATEGORIES.investments.faqs,
  },
  "mutual-funds": {
    slug: "mutual-funds",
    parentCategory: "investments",
    title: "Mutual Funds",
    heading: "Mutual Fund Investment Platforms in India",
    seoTitle: "Mutual Fund Investment Platforms in India",
    seoDescription:
      "Explore direct and regular mutual fund platforms in India. Understand SIP workflows, expense ratios, and market risk disclosures.",
    intro:
      "Discover mutual fund platforms supporting SIPs and lump-sum investments in India. Mutual fund investments are subject to market risks; read all scheme-related documents carefully and verify platform credentials before investing.",
    keywords: ["Mutual Fund Investment Platforms", "SIP Platforms India"],
    faqs: PRIMARY_CATEGORIES.investments.faqs,
  },
  "health-insurance": {
    slug: "health-insurance",
    parentCategory: "insurance",
    title: "Health Insurance",
    heading: "Health Insurance Plans in India",
    seoTitle: "Health Insurance Discovery in India — Key Terms & Checkpoints",
    seoDescription:
      "Explore individual and family floater health insurance options in India. Review waiting periods, network hospitals, and IRDAI policy disclosures.",
    intro:
      "Understand health insurance plan types, sum insured considerations, waiting periods, and cashless hospital networks in India. Verify final policy wordings and insurer registration directly with the IRDAI-licensed insurer.",
    keywords: ["Health Insurance India", "Family Floater Insurance India"],
    faqs: PRIMARY_CATEGORIES.insurance.faqs,
  },
  "term-life-insurance": {
    slug: "term-life-insurance",
    parentCategory: "insurance",
    title: "Term Life Insurance",
    heading: "Term Life Insurance Plans in India",
    seoTitle: "Term Life Insurance Discovery in India",
    seoDescription:
      "Explore pure term life protection options in India. Review policy tenure, claim disclosures, and rider terms directly with IRDAI-licensed insurers.",
    intro:
      "Learn about pure protection term life insurance structures, policy durations, and payout options in India. Verify eligibility, medical underwriting, and claim disclosures with the insurer.",
    keywords: ["Term Life Insurance India", "Life Cover India"],
    faqs: PRIMARY_CATEGORIES.insurance.faqs,
  },
};
