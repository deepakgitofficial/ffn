export interface BlogArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedAt: string;
  excerpt: string;
  relatedCategoryHref: string;
  relatedCategoryLabel: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "how-to-choose-your-first-credit-card",
    title: "How to Choose Your First Credit Card?",
    category: "Credit Cards",
    readTime: "5 min read",
    publishedAt: "2026-11-10",
    excerpt:
      "Understand fee structures, billing cycles, secured vs unsecured cards, and the Key Fact Statement before applying in India.",
    relatedCategoryHref: "/credit-cards",
    relatedCategoryLabel: "Explore Credit Cards",
    sections: [
      {
        heading: "1. Match the card type to your spending & credit history",
        paragraphs: [
          "Before comparing reward points or cashback themes, check whether you qualify for an unsecured entry-level card or if an FD-backed secured credit card is a more practical starting point.",
          "First-time earners without an existing credit score often find secured cards useful for building a repayment track record without needing extensive income history.",
        ],
      },
      {
        heading: "2. Review the Key Fact Statement (KFS) and total charges",
        paragraphs: [
          "Every RBI-regulated card issuer provides a standardized Most Important Terms and Conditions (MITC) and Key Fact Statement. Look beyond the headline joining fee:",
        ],
        bullets: [
          "Annual fee and the exact annual spend threshold required for a fee waiver (if applicable).",
          "Finance charges (APR) applied if you carry forward even a partial balance past the due date.",
          "Late payment fee slabs, cash advance charges, and foreign currency markup fees.",
        ],
      },
      {
        heading: "3. Keep utilization disciplined from month one",
        paragraphs: [
          "Paying the Total Amount Due (not just the Minimum Amount Due) on time every month avoids steep interest charges and supports healthy credit history over time.",
        ],
      },
    ],
  },
  {
    slug: "savings-account-vs-fixed-deposit",
    title: "Savings Account vs Fixed Deposit",
    category: "Banking",
    readTime: "4 min read",
    publishedAt: "2026-11-08",
    excerpt:
      "Compare liquidity, interest structures, withdrawal flexibility, and tax considerations between savings accounts and fixed deposits in India.",
    relatedCategoryHref: "/banking",
    relatedCategoryLabel: "Explore Banking Options",
    sections: [
      {
        heading: "Liquidity and daily access",
        paragraphs: [
          "A savings account is built for everyday cash flow—UPI transfers, debit card payments, salary credits, and automated utility bills—allowing instant withdrawals without lock-in penalties.",
          "A Fixed Deposit (FD) locks a lump sum for a chosen tenure (ranging from days to several years) at a contracted rate offered at the time of booking.",
        ],
      },
      {
        heading: "Key differences to evaluate",
        paragraphs: [
          "Depending on your emergency fund needs and time horizon, households often use both instruments together:",
        ],
        bullets: [
          "Withdrawal rules: Savings accounts allow anytime access; premature FD closure may carry an interest penalty depending on bank policy.",
          "Rate stability: Savings rates are variable, while standard FDs lock in the rate for the selected tenure.",
          "Taxation: Both savings interest (subject to applicable deductions) and FD interest are taxable according to your income tax slab; banks deduct TDS above statutory thresholds.",
        ],
      },
    ],
  },
  {
    slug: "what-is-a-demat-account",
    title: "What is a Demat Account?",
    category: "Investments",
    readTime: "5 min read",
    publishedAt: "2026-11-05",
    excerpt:
      "Learn how dematerialized accounts work with NSDL and CDSL in India, how they differ from trading accounts, and what charges to check.",
    relatedCategoryHref: "/investments/demat-account",
    relatedCategoryLabel: "Explore Demat Accounts",
    sections: [
      {
        heading: "Electronic custody for your securities",
        paragraphs: [
          "A Demat (Dematerialized) account holds financial securities such as equity shares, ETFs, government securities, and bonds in electronic form—eliminating physical paper share certificates.",
          "In India, securities in a Demat account are held with one of two central depositories, CDSL or NSDL, accessed through a SEBI-registered Depository Participant (DP).",
        ],
      },
      {
        heading: "Demat account vs Trading account",
        paragraphs: [
          "While a Demat account acts as a digital vault, a Trading account is the order-execution interface used to place buy and sell orders on stock exchanges such as NSE or BSE. Most brokers open both together during onboarding.",
        ],
        bullets: [
          "Verify that your chosen broker and DP hold active SEBI registration.",
          "Check the Annual Maintenance Charge (AMC), BSDA (Basic Services Demat Account) eligibility, and DP debit charges per sell transaction.",
          "Remember that equity and market-linked instruments are subject to market risks.",
        ],
      },
    ],
  },
  {
    slug: "how-does-a-credit-score-work",
    title: "How Does a Credit Score Work?",
    category: "Credit & Loans",
    readTime: "6 min read",
    publishedAt: "2026-11-02",
    excerpt:
      "A clear guide to how RBI-licensed credit bureaus in India calculate credit scores, soft vs hard inquiries, and how to read your report.",
    relatedCategoryHref: "/loans/credit-score",
    relatedCategoryLabel: "Explore Credit Score Services",
    sections: [
      {
        heading: "What a credit score represents",
        paragraphs: [
          "In India, four RBI-licensed Credit Information Companies—TransUnion CIBIL, Experian, Equifax, and CRIF High Mark—compile borrowing and repayment records reported by banks and NBFCs into a three-digit credit score (commonly ranging from 300 to 900).",
        ],
      },
      {
        heading: "Core factors behind your credit profile",
        paragraphs: [
          "Each bureau uses proprietary scoring models, though lenders commonly look closely at:",
        ],
        bullets: [
          "Repayment track record: On-time payment of EMIs and credit card dues.",
          "Credit utilization ratio: How much of your sanctioned revolving credit limit you use regularly.",
          "Credit mix and vintage: Balance between secured loans and unsecured credit, plus account age.",
          "Hard inquiries: Multiple loan or card applications in a short period can signal higher credit hunger.",
        ],
      },
      {
        heading: "Checking your report safely",
        paragraphs: [
          "Under RBI directions, individuals are entitled to one free full credit report each calendar year from each credit bureau. Reviewing your own report is a soft inquiry and does not reduce your score.",
        ],
      },
    ],
  },
  {
    slug: "things-to-check-before-applying-personal-loan",
    title: "Things to Check Before Applying for a Personal Loan",
    category: "Loans",
    readTime: "5 min read",
    publishedAt: "2026-10-28",
    excerpt:
      "Essential checklist for Indian borrowers: verifying RBI-regulated lenders, reading the APR in the KFS, and checking prepayment terms.",
    relatedCategoryHref: "/loans/personal-loans",
    relatedCategoryLabel: "Explore Personal Loans",
    sections: [
      {
        heading: "1. Confirm the lender is RBI-regulated",
        paragraphs: [
          "Before sharing PAN, Aadhaar, or bank statements on any portal or app, confirm the name of the regulated bank or NBFC backing the loan and verify its details on the official RBI directory.",
        ],
      },
      {
        heading: "2. Compare APR instead of flat interest quotes",
        paragraphs: [
          "A loan's Annual Percentage Rate (APR) captures the annualized cost including interest rate and upfront processing or platform fees. Always read the Key Fact Statement (KFS) carefully:",
        ],
        bullets: [
          "Processing fees, documentation charges, and applicable GST.",
          "Prepayment or foreclosure charges and minimum lock-in periods.",
          "Penal charges for delayed EMIs and bounce charges.",
        ],
      },
      {
        heading: "3. Avoid multiple simultaneous applications",
        paragraphs: [
          "Submitting applications to several lenders at once creates multiple hard inquiries on your credit report. Shortlist options first and verify indicative eligibility before submitting a formal application.",
        ],
      },
    ],
  },
];

export function getBlogBySlug(slug: string) {
  return BLOG_ARTICLES.find((article) => article.slug === slug);
}
