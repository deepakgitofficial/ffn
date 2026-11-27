import type { AffiliateNetworkId } from "./affiliateConfig";
import type { PrimaryCategorySlug } from "./categories";

export interface AffiliateProduct {
  id: number;
  slug: string;
  name: string;
  provider: string;
  category: string;
  categorySlug: PrimaryCategorySlug;
  subCategorySlug: string;
  listingType: "sponsored" | "organic";
  featured: boolean;
  affiliateNetwork: AffiliateNetworkId;
  affiliateUrl: string;
  alternateAffiliateUrl?: string;
  highlightBadge?: string;
  headlineStats?: { label: string; value: string }[];
  description: string;
  features: string[];
  fees: string;
  eligibility: string;
  importantTerms: string;
  risksAndNotes: string;
}

/**
 * Centralized product catalog for discovery & affiliate partnerships.
 * Partner listings reflect shared program highlights with T&C notices;
 * placeholder entries remain clearly marked for categories awaiting live feeds.
 */
export const AFFILIATE_PRODUCTS: AffiliateProduct[] = [
  {
    id: 26,
    slug: "slice-credit-card",
    name: "slice Credit Card (Super Card)",
    provider: "slice Small Finance Bank",
    category: "Credit Cards",
    categorySlug: "credit-cards",
    subCategorySlug: "credit-cards",
    listingType: "sponsored",
    featured: true,
    affiliateNetwork: "referral",
    affiliateUrl:
      "https://slice.bank.in/?af_xp=custom&pid=referral&c=invite_friends&deep_link_value=ic&deep_link_sub1=DEEPA4183919",
    highlightBadge: "Up to 3%* Cashback",
    headlineStats: [
      { label: "Joining / Annual", value: "₹0 / ₹0" },
      { label: "Super Card", value: "Up to 3%*" },
      { label: "Savings Interest", value: "100% RBI Repo*" },
    ],
    description:
      "No-annual-fee slice Super Card paired with UPI payments and daily savings interest linked to 100% of the RBI repo rate (subject to slice Small Finance Bank T&C).",
    features: [
      "Up to 3%* cashback on the slice Super Card",
      "Daily interest on linked savings at 100% of the RBI repo rate*",
      "Send money seamlessly with integrated UPI payments",
      "No annual fee and no joining fee",
    ],
    fees: "No joining or annual fee; verify late payment, cash advance, and MITC charges with slice Small Finance Bank",
    eligibility: "Resident Indian individuals (18+); subject to slice Small Finance Bank KYC and credit underwriting",
    importantTerms:
      "Cashback tiers, UPI credit terms, and savings interest rate changes follow RBI repo rate revisions and slice Small Finance Bank T&C.",
    risksAndNotes:
      "Referral partner listing. Always review the official Key Fact Statement (KFS) and MITC on slice.bank.in before applying.",
  },
  {
    id: 1,
    slug: "axis-bank-neo-credit-card",
    name: "Axis Bank Neo Credit Card",
    provider: "Axis Bank",
    category: "Credit Cards",
    categorySlug: "credit-cards",
    subCategorySlug: "credit-cards",
    listingType: "sponsored",
    featured: true,
    affiliateNetwork: "gromo",
    affiliateUrl: "https://sales.gromo.in/ack/42ispJzAwY",
    highlightBadge: "Lifetime Free*",
    headlineStats: [
      { label: "Joining / Annual", value: "Lifetime Free*" },
      { label: "Dining & Apps", value: "10%–₹120 Off*" },
      { label: "Rewards", value: "1 EDGE / ₹200" },
    ],
    description:
      "Everyday lifestyle and dining credit card from Axis Bank featuring partner discounts on Zomato, Blinkit, BookMyShow, Myntra, and Paytm utility bills.",
    features: [
      "Lifetime free credit card offer (subject to Axis Bank campaign terms)",
      "Flat ₹120 off on Zomato & 10% discount on Blinkit, BookMyShow, and Myntra*",
      "5% off on utility bill payments via Paytm*",
      "Fuel surcharge waiver & 1 EDGE Reward Point per ₹200 spent",
    ],
    fees: "Lifetime free under eligible partner offer*; verify fuel, late payment, and MITC charges with Axis Bank",
    eligibility: "Resident Indian individuals (18+); subject to Axis Bank income, KYC, and credit score checks",
    importantTerms:
      "Merchant discounts carry monthly caps and minimum order thresholds per Axis Bank & merchant T&C.",
    risksAndNotes:
      "Affiliate partner listing. Revolving credit balances attract high finance charges if not paid in full by the due date.",
  },
  {
    id: 17,
    slug: "roarbank-credit-card",
    name: "Roarbank Credit Card",
    provider: "Roarbank",
    category: "Credit Cards",
    categorySlug: "credit-cards",
    subCategorySlug: "credit-cards",
    listingType: "sponsored",
    featured: false,
    affiliateNetwork: "gromo",
    affiliateUrl: "https://sales.gromo.in/rr/42ispJzAwY",
    highlightBadge: "Up to 20%* Cashback",
    headlineStats: [
      { label: "Joining / Annual", value: "₹0 / ₹0" },
      { label: "Cashback", value: "Up to 20%*" },
      { label: "Credit Limit", value: "Up to ₹3,00,000*" },
    ],
    description:
      "Zero-fee digital credit card offering flexible monthly category cashback selection and credit limits up to ₹3,00,000 subject to underwriting.",
    features: [
      "₹0 joining fee and ₹0 annual fee",
      "Earn up to 20%* cashback on 2 selected spend categories every month",
      "Indicative credit limit up to ₹3,00,000* based on eligibility",
    ],
    fees: "₹0 joining and ₹0 annual fee; verify finance charges, late fees, and forex markup with provider",
    eligibility: "Resident Indian applicants meeting partner bank KYC and credit assessment criteria",
    importantTerms:
      "Category cashback caps, eligible MCCs, and assigned credit limits depend on monthly selection and issuer T&C.",
    risksAndNotes:
      "Affiliate partner listing. Confirm issuer bank KFS/MITC and monthly cashback capping rules before applying.",
  },
  {
    id: 18,
    slug: "weekend-rewards-lifestyle-credit-card",
    name: "Weekend Rewards & Lifestyle Credit Card",
    provider: "Partner Bank (Verify on Portal)",
    category: "Credit Cards",
    categorySlug: "credit-cards",
    subCategorySlug: "credit-cards",
    listingType: "organic",
    featured: false,
    affiliateNetwork: "gromo",
    affiliateUrl: "https://sales.gromo.in/di/42ispJzAwY",
    highlightBadge: "1.8%* Low Forex",
    headlineStats: [
      { label: "Weekend Spend", value: "2X Rewards*" },
      { label: "Forex Markup", value: "1.8%*" },
      { label: "Annual Bonus", value: "3,000 Pts*" },
    ],
    description:
      "Shopping, dining, travel, and entertainment credit card built around weekend reward acceleration, monthly movie perks, and low 1.8% forex markup.",
    features: [
      "2X reward points on weekend transactions*",
      "Complimentary movie tickets every month (per offer terms)*",
      "3,000 bonus reward points on ₹5 Lakh+ annual spends*",
      "Low 1.8%* forex markup for international transactions",
    ],
    fees: "Verify joining fee, annual fee, and milestone waiver criteria on the partner portal",
    eligibility: "Subject to issuing bank income, age, and credit bureau underwriting",
    importantTerms:
      "Verify exact issuing bank name, movie ticket cap, and reward redemption value in the official MITC.",
    risksAndNotes:
      "Affiliate partner listing. Always review the official Key Fact Statement (KFS) on the destination portal before submitting KYC.",
  },
  {
    id: 19,
    slug: "hdfc-pixel-play-credit-card",
    name: "HDFC Pixel Play Credit Card",
    provider: "HDFC Bank",
    category: "Credit Cards",
    categorySlug: "credit-cards",
    subCategorySlug: "credit-cards",
    listingType: "sponsored",
    featured: true,
    affiliateNetwork: "gromo",
    affiliateUrl: "https://sales.gromo.in/hpx/42ispJzAwY",
    highlightBadge: "DIY Digital Card",
    headlineStats: [
      { label: "Choice Packs", value: "5% Cashback*" },
      { label: "Top Merchant", value: "3% Cashback*" },
      { label: "App Control", value: "PayZapp DIY" },
    ],
    description:
      "100% digital customizable credit card from HDFC Bank managed via PayZapp—choose your preferred cashback merchant packs, card design, and billing date.",
    features: [
      "5% cashback* on your choice of 2 merchant packs",
      "3% cashback* on 1 selected merchant (Amazon, Flipkart, or PayZapp)",
      "Unlimited 1% cashback* on all other eligible spends",
      "DIY customization for card design, billing date, and full PayZapp control",
    ],
    fees: "Verify joining/annual fee, fee waiver spend threshold, and PayZapp CashPoints terms with HDFC Bank",
    eligibility: "Resident Indian applicants meeting HDFC Bank Pixel Play age, income, and credit norms",
    importantTerms:
      "Cashback is credited as PayZapp CashPoints subject to monthly category caps and excluded MCCs.",
    risksAndNotes:
      "Affiliate partner listing. Review HDFC Bank MITC and CashPoints redemption rules before applying.",
  },
  {
    id: 20,
    slug: "uni-gold-cashback-credit-card",
    name: "Uni Gold Cashback Credit Card",
    provider: "Uni Cards Partner Bank",
    category: "Credit Cards",
    categorySlug: "credit-cards",
    subCategorySlug: "credit-cards",
    listingType: "organic",
    featured: false,
    affiliateNetwork: "gromo",
    affiliateUrl: "https://sales.gromo.in/ug/42ispJzAwY",
    highlightBadge: "Zero Forex Markup",
    headlineStats: [
      { label: "Joining / Annual", value: "₹0 / ₹0" },
      { label: "Top Brands", value: "5% Gold*" },
      { label: "Forex Markup", value: "Zero*" },
    ],
    description:
      "Zero joining and annual fee credit card featuring gold-backed rewards across Amazon, Zomato, Myntra, and Zepto alongside zero forex markup.",
    features: [
      "Zero joining fee and zero annual fee",
      "1% assured Gold cashback* on eligible everyday spends",
      "Unlimited 5% Gold rewards* on Amazon, Zomato, Myntra, Zepto & more",
      "5X value at Uni Store and zero forex markup*",
    ],
    fees: "₹0 joining and annual fee; verify Gold redemption fees, GST, and issuing bank charges on portal",
    eligibility: "Resident Indian individuals subject to partner bank KYC and credit eligibility",
    importantTerms:
      "Gold reward valuation, partner merchant list, and zero forex conditions apply per Uni & issuing bank T&C.",
    risksAndNotes:
      "Affiliate partner listing. Confirm the RBI-regulated issuing bank name and digital gold terms prior to onboarding.",
  },
  {
    id: 21,
    slug: "federal-bank-scapia-credit-card",
    name: "Federal Bank Scapia Credit Card",
    provider: "Federal Bank",
    category: "Credit Cards",
    categorySlug: "credit-cards",
    subCategorySlug: "credit-cards",
    listingType: "sponsored",
    featured: true,
    affiliateNetwork: "gromo",
    affiliateUrl: "https://sales.gromo.in/scp/42ispJzAwY",
    highlightBadge: "Zero Forex Travel",
    headlineStats: [
      { label: "Joining / Annual", value: "₹0 / ₹0" },
      { label: "Travel Coins", value: "20% Scapia*" },
      { label: "Forex Markup", value: "Zero*" },
    ],
    description:
      "Lifetime-free co-branded travel credit card from Federal Bank with zero international forex markup, Scapia Coins rewards, and spend-based domestic lounge access.",
    features: [
      "₹0 joining fee and ₹0 annual fee",
      "Earn 20% Scapia Coins* on travel booked via Scapia app & 10%* on other eligible spends",
      "Unlimited domestic airport lounge access* on meeting monthly spend criteria (₹10K Visa / ₹15K RuPay)",
      "Zero forex markup on international spends with full digital Scapia app control",
    ],
    fees: "₹0 joining & annual fee; verify late payment, cash advance, and redemption terms with Federal Bank",
    eligibility: "Resident Indian individuals meeting Federal Bank & Scapia KYC and underwriting norms",
    importantTerms:
      "Monthly spend milestones apply for complimentary domestic lounge access; Scapia Coins conversion value applies per program T&C.",
    risksAndNotes:
      "Affiliate partner listing. Review Federal Bank MITC and lounge spend-threshold terms before applying.",
  },
  {
    id: 22,
    slug: "cheq-au-credit-card",
    name: "CheQ AU Credit Card",
    provider: "AU Small Finance Bank",
    category: "Credit Cards",
    categorySlug: "credit-cards",
    subCategorySlug: "credit-cards",
    listingType: "sponsored",
    featured: false,
    affiliateNetwork: "gromo",
    affiliateUrl: "https://sales.gromo.in/ca/42ispJzAwY",
    highlightBadge: "RuPay + Visa Dual",
    headlineStats: [
      { label: "Joining / Annual", value: "Lifetime Free*" },
      { label: "UPI & Brands", value: "2.5%–12%*" },
      { label: "Card Network", value: "RuPay + Visa" },
    ],
    description:
      "Lifetime-free dual-network (RuPay + Visa) credit card from AU Small Finance Bank and CheQ offering accelerated rewards on UPI scan & pay, travel, and top shopping apps.",
    features: [
      "Lifetime free (₹0 joining and ₹0 annual fee)",
      "Up to 12%* rewards on Amazon, Flipkart, Zomato, flights, hotels & bills",
      "5%* rewards on 10,000+ brands & 2.5%* rewards on UPI scan & pay",
      "1%* rewards on other spends + 1% fuel surcharge waiver; RuPay + Visa dual card setup",
    ],
    fees: "₹0 joining and annual fee; verify add-on, fuel waiver caps, and finance charges with AU Small Finance Bank",
    eligibility: "100% digital application; approval and credit limit subject to AU Small Finance Bank underwriting",
    importantTerms:
      "Reward percentages, monthly caps, and redemption rules vary by category and CheQ/AU Bank T&C.",
    risksAndNotes:
      "Affiliate partner listing. Digital turnaround times are indicative only and never guarantee approval.",
  },
  {
    id: 23,
    slug: "bobcard-credit-card",
    name: "BOBCARD Credit Card",
    provider: "BOBCARD (Bank of Baroda)",
    category: "Credit Cards",
    categorySlug: "credit-cards",
    subCategorySlug: "credit-cards",
    listingType: "organic",
    featured: false,
    affiliateNetwork: "gromo",
    affiliateUrl: "https://sales.gromo.in/co/42ispJzAwY",
    highlightBadge: "Travel & Lifestyle",
    headlineStats: [
      { label: "Fitness Perk", value: "6M FITPASS Pro*" },
      { label: "Lounge", value: "Air & Rail*" },
      { label: "Fee Waiver", value: "Spend-Based*" },
    ],
    description:
      "Feature-rich credit card range from BOBCARD offering movie offers, IRCTC railway reward points, complimentary airport and railway lounge access, and spend-based annual fee waivers.",
    features: [
      "Complimentary 6-month FITPASS Pro membership* & Buy 1 Get 1 movie ticket offer*",
      "Reward points on IRCTC train bookings and accelerated eligible spends*",
      "Complimentary airport and railway lounge access* (variant-dependent)",
      "Welcome vouchers/points and annual fee waiver on eligible spend milestones*",
    ],
    fees: "Variant-dependent joining/annual fee with milestone waiver options; verify exact card tariff with BOBCARD",
    eligibility: "Resident Indian individuals meeting BOBCARD income, age, and credit bureau criteria",
    importantTerms:
      "Benefits, lounge visit counts, and fee structures vary across BOBCARD variants; verify chosen variant MITC.",
    risksAndNotes:
      "Affiliate partner listing. Always verify the specific BOBCARD variant selected during your application.",
  },
  {
    id: 24,
    slug: "sbi-credit-card",
    name: "SBI Credit Card",
    provider: "SBI Card",
    category: "Credit Cards",
    categorySlug: "credit-cards",
    subCategorySlug: "credit-cards",
    listingType: "organic",
    featured: false,
    affiliateNetwork: "gromo",
    affiliateUrl: "https://sales.gromo.in/xs/42ispJzAwY",
    highlightBadge: "Rewards & Dining",
    headlineStats: [
      { label: "Rewards", value: "Points on Spends*" },
      { label: "Lifestyle", value: "Dining & Travel*" },
      { label: "Offers", value: "Cashback & Deals" },
    ],
    description:
      "Explore SBI Card credit card options designed for everyday shopping, dining, travel privileges, and instant merchant discounts across India.",
    features: [
      "Reward points on eligible everyday retail and online spends*",
      "Partner dining, travel, and lifestyle discount offers*",
      "Seasonal cashback and EMI offers across participating merchants",
    ],
    fees: "Verify exact variant joining fee, renewal fee, and spend-based reversal terms on SBI Card portal",
    eligibility: "Salaried or self-employed Indian residents meeting SBI Card credit and KYC criteria",
    importantTerms:
      "Exact reward rate, lounge eligibility, and annual charges depend on the specific SBI Card variant offered.",
    risksAndNotes:
      "Affiliate partner listing. Review the selected card's MITC and Key Fact Statement before e-signing.",
  },
  {
    id: 25,
    slug: "yes-bank-credit-card",
    name: "YES BANK Credit Card",
    provider: "YES BANK",
    category: "Credit Cards",
    categorySlug: "credit-cards",
    subCategorySlug: "credit-cards",
    listingType: "organic",
    featured: false,
    affiliateNetwork: "gromo",
    affiliateUrl: "https://sales.gromo.in/yc/42ispJzAwY",
    highlightBadge: "100% Digital KYC",
    headlineStats: [
      { label: "Onboarding", value: "Paperless Digital" },
      { label: "Categories", value: "Grocery & Bills*" },
      { label: "Fuel", value: "Surcharge Waiver*" },
    ],
    description:
      "Digital-first credit card options from YES BANK featuring paperless onboarding, rewards on utility bill payments, shopping/grocery cashback, and fuel surcharge waivers.",
    features: [
      "100% digital and paperless application journey",
      "Cashback and reward offers on shopping, groceries, and bill payments*",
      "Fuel surcharge waiver at eligible fuel stations across India*",
    ],
    fees: "Verify variant-specific joining/annual fee and surcharge waiver caps with YES BANK",
    eligibility: "Resident Indian applicants meeting YES BANK age, income, and credit bureau criteria",
    importantTerms:
      "Cashback/reward caps and waiver eligibility vary by YES BANK card variant and official schedule of charges.",
    risksAndNotes:
      "Affiliate partner listing. Confirm exact card variant terms in YES BANK's MITC prior to activation.",
  },
  {
    id: 2,
    slug: "sample-fd-secured-credit-card",
    name: "Sample FD-Backed Secured Card",
    provider: "Sample Partner Bank B",
    category: "Secured Cards",
    categorySlug: "credit-cards",
    subCategorySlug: "secured-cards",
    listingType: "organic",
    featured: false,
    affiliateNetwork: "cuelinks",
    affiliateUrl: "https://example.com/affiliate/sample-secured-card",
    description:
      "Illustrative placeholder listing for a credit card issued against a fixed deposit lien to help users establish a credit history.",
    features: [
      "Credit limit linked to an underlying Fixed Deposit",
      "Reports repayment behaviour to Indian credit bureaus",
      "Digital application workflow with KYC verification",
    ],
    fees: "Verify FD minimum amount, card issuance, and renewal charges with provider",
    eligibility: "Verify resident Indian age and FD opening criteria with provider",
    importantTerms:
      "Fixed deposit remains under bank lien while the card is active; premature closure of FD requires settling card dues.",
    risksAndNotes:
      "Placeholder sample entry. Missed payments still negatively impact credit bureau scores and may trigger FD liquidation.",
  },
  {
    id: 3,
    slug: "airtel-digital-savings-account",
    name: "Airtel Digital Savings Account",
    provider: "Airtel Payments Bank",
    category: "Savings Account",
    categorySlug: "banking",
    subCategorySlug: "savings-account",
    listingType: "sponsored",
    featured: false,
    affiliateNetwork: "gromo",
    affiliateUrl: "http://sales.gromo.in/zd/42ispJzAwY",
    highlightBadge: "Digital Banking",
    headlineStats: [
      { label: "Onboarding", value: "100% Digital KYC" },
      { label: "Payments", value: "UPI, NEFT & IMPS" },
    ],
    description:
      "Digital savings account from Airtel Payments Bank designed for everyday UPI transfers, bill payments, and mobile-first banking.",
    features: [
      "Digital Video KYC onboarding for eligible resident individuals",
      "UPI, IMPS, and NEFT fund transfers with virtual debit card access",
      "Mobile banking app with instant account statements",
    ],
    fees: "Verify account maintenance, debit card, and transaction charges with provider",
    eligibility: "Resident Indian individuals (18+); PAN & Aadhaar KYC required",
    importantTerms:
      "Interest slabs, balance limits, and transaction caps apply per Airtel Payments Bank & RBI payments bank norms.",
    risksAndNotes:
      "Affiliate partner listing. Always verify current interest rates, balance limits, and schedule of charges on the bank's official website.",
  },
  {
    id: 13,
    slug: "kotak-811-zero-balance-savings-account",
    name: "Kotak 811 Zero Balance Savings Account",
    provider: "Kotak Mahindra Bank",
    category: "Savings Account",
    categorySlug: "banking",
    subCategorySlug: "savings-account",
    listingType: "sponsored",
    featured: true,
    affiliateNetwork: "gromo",
    affiliateUrl: "https://sales.gromo.in/kt/42ispJzAwY",
    alternateAffiliateUrl: "https://sales.gromo.in/tk/42ispJzAwY",
    highlightBadge: "Zero Balance",
    headlineStats: [
      { label: "Interest Rate", value: "Up to 4%* p.a." },
      { label: "Min. Balance", value: "Zero Balance" },
      { label: "Debit Card", value: "Free Virtual Card" },
    ],
    description:
      "Open a zero-balance Kotak 811 digital savings account online in minutes with no monthly balance maintenance requirement and a free virtual debit card.",
    features: [
      "Zero monthly balance maintenance requirement",
      "Earn up to 4%* p.a. interest on savings balance (slab-based)",
      "Free virtual debit card loaded with partner offers",
      "Eligible debit card spend cashback offers up to ₹6,000* (per T&C)",
    ],
    fees: "No minimum balance maintenance fee; verify physical card & service charges with Kotak Mahindra Bank",
    eligibility: "Resident Indian individuals (18+) with valid PAN and Aadhaar for digital KYC",
    importantTerms:
      "Interest rates are subject to balance slabs and periodic revision. Cashback and virtual card offers apply per active bank/partner T&C.",
    risksAndNotes:
      "Affiliate partner listing. Confirm full KYC completion timelines, slab interest rates, and offer eligibility directly on Kotak Mahindra Bank's portal.",
  },
  {
    id: 14,
    slug: "jio-payments-bank-savings-account",
    name: "Jio Payments Bank Zero Balance Account",
    provider: "Jio Payments Bank",
    category: "Savings Account",
    categorySlug: "banking",
    subCategorySlug: "savings-account",
    listingType: "sponsored",
    featured: true,
    affiliateNetwork: "gromo",
    affiliateUrl: "https://sales.gromo.in/pj/42ispJzAwY",
    highlightBadge: "Up to 6.5%* Savings Pro",
    headlineStats: [
      { label: "Savings Pro", value: "Up to 6.5%* p.a." },
      { label: "Min. Balance", value: "Zero Balance" },
      { label: "Debit Card", value: "Free Platinum Card" },
    ],
    description:
      "100% digital zero-balance savings account from Jio Payments Bank with no maintenance charges, a free Platinum Debit Card, and Savings Pro option.",
    features: [
      "Zero balance account with no minimum balance or maintenance charges",
      "Free Platinum Debit Card for ATM withdrawals and shopping",
      "Earn up to 6.5%* p.a. returns with Savings Pro (subject to product terms)",
      "100% digital account opening in a few clicks",
    ],
    fees: "No minimum balance maintenance charges; verify ATM/card & Savings Pro terms with provider",
    eligibility: "Resident Indian individuals (18+) completing digital Aadhaar/PAN KYC",
    importantTerms:
      "Savings Pro returns and features are governed by Jio Payments Bank's official Savings Pro terms and RBI payments bank guidelines.",
    risksAndNotes:
      "Affiliate partner listing. Review Savings Pro sweep/investment mechanics, liquidity rules, and applicable charges directly with Jio Payments Bank.",
  },
  {
    id: 15,
    slug: "equitas-selfe-savings-account",
    name: "Equitas Selfe Savings Account",
    provider: "Equitas Small Finance Bank",
    category: "Savings Account",
    categorySlug: "banking",
    subCategorySlug: "savings-account",
    listingType: "organic",
    featured: false,
    affiliateNetwork: "gromo",
    affiliateUrl: "https://sales.gromo.in/eq/42ispJzAwY",
    highlightBadge: "Up to 7%* Interest",
    headlineStats: [
      { label: "Interest Rate", value: "Up to 7%* p.a." },
      { label: "Maintenance", value: "No Maintenance Fee" },
      { label: "Transfers", value: "Free 24x7 Online" },
    ],
    description:
      "Online digital savings account from Equitas Small Finance Bank offering slab-based interest up to 7%* p.a., zero maintenance charges, and 24x7 digital transfers.",
    features: [
      "Earn up to 7%* p.a. interest on eligible savings balance slabs",
      "No account maintenance charges",
      "Choice of virtual and physical debit card",
      "Free 24x7 online fund transfers (IMPS, NEFT, UPI)",
    ],
    fees: "No maintenance charges; verify physical debit card issuance/AMC and slab rules with provider",
    eligibility: "Resident Indian individuals (18+) with PAN, Aadhaar, and Video KYC",
    importantTerms:
      "Savings interest up to 7%* p.a. applies on specific balance slabs as published by Equitas Small Finance Bank.",
    risksAndNotes:
      "Affiliate partner listing. Verify current interest rate slabs and scheduled small finance bank DICGC coverage details directly with the bank.",
  },
  {
    id: 16,
    slug: "dbs-bank-personal-savings-account",
    name: "DBS Bank Personal Savings Account",
    provider: "DBS Bank India",
    category: "Savings Account",
    categorySlug: "banking",
    subCategorySlug: "savings-account",
    listingType: "organic",
    featured: false,
    affiliateNetwork: "gromo",
    affiliateUrl: "https://sales.gromo.in/db/42ispJzAwY",
    highlightBadge: "Up to 7%* p.a.",
    headlineStats: [
      { label: "Interest Rate", value: "Up to 7%* p.a." },
      { label: "Balance", value: "Lower MAB" },
      { label: "Access", value: "Debit Card & Passbook" },
    ],
    description:
      "Online personal savings account from DBS Bank India featuring lower minimum average balance requirements, unlimited withdrawals across channels, and debit card access.",
    features: [
      "Lower minimum average balance requirement compared to standard tiers",
      "Earn up to 7%* p.a. interest rate on eligible balance slabs",
      "Unlimited withdrawals across supported banking channels",
      "Free debit card and passbook facility",
    ],
    fees: "Verify exact Minimum Average Balance (MAB) tier and debit card fee schedule with DBS Bank India",
    eligibility: "Resident Indian individuals (18+) subject to DBS Bank KYC and onboarding checks",
    importantTerms:
      "Interest rates, MAB thresholds, and free withdrawal channel terms vary by account variant and RBI guidelines.",
    risksAndNotes:
      "Affiliate partner listing. Always review the latest DBS Bank India schedule of charges and interest slab table before opening an account.",
  },
  {
    id: 4,
    slug: "sample-term-fixed-deposit",
    name: "Sample Flexible Tenure Fixed Deposit",
    provider: "Sample Banking Institution D",
    category: "Fixed Deposits",
    categorySlug: "banking",
    subCategorySlug: "fixed-deposits",
    listingType: "organic",
    featured: false,
    affiliateNetwork: "direct",
    affiliateUrl: "https://example.com/affiliate/sample-fixed-deposit",
    description:
      "Illustrative placeholder listing for a term deposit offering cumulative and periodic interest payout choices.",
    features: [
      "Choice of cumulative or monthly/quarterly payout options",
      "Multiple tenure bands for short and medium goals",
      "Nomination facility available during digital setup",
    ],
    fees: "Verify premature withdrawal penalty and lock-in rules with provider",
    eligibility: "Verify resident / senior citizen eligibility with provider",
    importantTerms:
      "Interest earned is subject to applicable Income Tax rules and TDS thresholds unless eligible exemptions apply.",
    risksAndNotes:
      "Placeholder sample entry. Confirm whether the issuer is an RBI-scheduled bank or NBFC and review applicable credit ratings.",
  },
  {
    id: 5,
    slug: "sample-upi-payments-app",
    name: "Sample UPI & Bill Payments App",
    provider: "Sample Fintech Payments E",
    category: "UPI & Payments",
    categorySlug: "banking",
    subCategorySlug: "upi-payments",
    listingType: "organic",
    featured: false,
    affiliateNetwork: "earnkaro",
    affiliateUrl: "https://example.com/affiliate/sample-upi-app",
    description:
      "Illustrative placeholder listing for a UPI payment application supporting QR scan-and-pay, bank transfers, and utility bill payments.",
    features: [
      "Instant UPI transfers linked to participating Indian banks",
      "BBPS utility bill reminders and receipts",
      "UPI Lite / RuPay on UPI support where enabled by bank",
    ],
    fees: "Verify convenience fees on specific bill/card categories with provider",
    eligibility: "Requires an active Indian bank account and registered mobile number",
    importantTerms:
      "Transaction limits follow NPCI and issuing bank per-day caps.",
    risksAndNotes:
      "Placeholder sample entry. Never share your UPI PIN or approve unknown collect requests.",
  },
  {
    id: 6,
    slug: "sample-demat-trading-account",
    name: "Sample Equity & Demat Platform",
    provider: "Sample Securities Broker F",
    category: "Demat Account",
    categorySlug: "investments",
    subCategorySlug: "demat-account",
    listingType: "sponsored",
    featured: true,
    affiliateNetwork: "vcommission",
    affiliateUrl: "https://example.com/affiliate/sample-demat-account",
    description:
      "Illustrative placeholder listing for an online demat and trading account platform for equities, ETFs, and IPO applications.",
    features: [
      "Paperless KYC onboarding with CDSL/NSDL depository linkage",
      "Equity delivery, ETF, and ASBA/UPI IPO application access",
      "Consolidated portfolio and tax-ready P&L statements",
    ],
    fees: "Verify account opening fee, DP charges, and AMC with provider",
    eligibility: "Requires PAN, Aadhaar, and active Indian bank account",
    importantTerms:
      "Brokerage, STT, exchange transaction charges, and GST apply as per the broker's official tariff sheet.",
    risksAndNotes:
      "Investments in securities market are subject to market risks. Verify SEBI registration of the broker before opening an account.",
  },
  {
    id: 7,
    slug: "sample-direct-mutual-fund-platform",
    name: "Sample Direct Mutual Fund Platform",
    provider: "Sample Investment Platform G",
    category: "Mutual Funds",
    categorySlug: "investments",
    subCategorySlug: "mutual-funds",
    listingType: "organic",
    featured: true,
    affiliateNetwork: "impact",
    affiliateUrl: "https://example.com/affiliate/sample-mutual-funds",
    description:
      "Illustrative placeholder listing for a mutual fund discovery and SIP execution platform supporting direct-plan tracking.",
    features: [
      "SIP and lump-sum order workflows via UPI or e-mandate",
      "Supports equity, debt, hybrid, and index fund categories",
      "Portfolio overlap and expense ratio visibility",
    ],
    fees: "Verify platform fee, AMC expense ratio, and exit loads with provider",
    eligibility: "Requires SEBI-compliant mutual fund KYC completion",
    importantTerms:
      "Verify whether the platform offers Direct plans (SEBI RIA/Execution-Only Platform) or Regular plans (AMFI-registered distributor).",
    risksAndNotes:
      "Mutual Fund investments are subject to market risks; read all scheme related documents carefully.",
  },
  {
    id: 8,
    slug: "sample-personal-loan-lender",
    name: "Sample Flexible Personal Loan",
    provider: "Sample Regulated Lender H",
    category: "Personal Loans",
    categorySlug: "loans",
    subCategorySlug: "personal-loans",
    listingType: "sponsored",
    featured: true,
    affiliateNetwork: "direct",
    affiliateUrl: "https://example.com/affiliate/sample-personal-loan",
    description:
      "Illustrative placeholder listing for an unsecured personal loan for medical, travel, or planned household expenses.",
    features: [
      "Digital eligibility review and document upload",
      "Fixed monthly EMI schedule across approved tenure",
      "Key Fact Statement (KFS) provided prior to disbursal",
    ],
    fees: "Verify interest rate, APR, processing fee, and foreclosure charges with provider",
    eligibility: "Verify age, income threshold, and credit score criteria with provider",
    importantTerms:
      "Sanction, loan amount, and interest rate depend solely on lender underwriting and credit verification.",
    risksAndNotes:
      "Placeholder sample entry. Borrowing carries repayment obligations; missed EMIs affect credit history and incur penal charges.",
  },
  {
    id: 9,
    slug: "sample-msme-business-loan",
    name: "Sample MSME Working Capital Loan",
    provider: "Sample Commercial NBFC I",
    category: "Business Loans",
    categorySlug: "loans",
    subCategorySlug: "business-loans",
    listingType: "organic",
    featured: false,
    affiliateNetwork: "cuelinks",
    affiliateUrl: "https://example.com/affiliate/sample-business-loan",
    description:
      "Illustrative placeholder listing for unsecured or collateral-backed MSME financing to manage inventory and working capital cycles.",
    features: [
      "Evaluates GST returns and business bank account cash flows",
      "Term loan and overdraft line structures (subject to eligibility)",
      "Transparent repayment schedule via lender KFS",
    ],
    fees: "Verify processing fee, APR, and stamp duty with provider",
    eligibility: "Verify business vintage, turnover, and GST/ITR criteria with provider",
    importantTerms:
      "Subject to lender credit appraisal, KYC, and business verification.",
    risksAndNotes:
      "Placeholder sample entry. Confirm lender RBI registration and total cost of credit before signing loan agreements.",
  },
  {
    id: 10,
    slug: "sample-credit-score-portal",
    name: "Sample Credit Profile & Report Check",
    provider: "Sample Credit Bureau Partner J",
    category: "Credit Score",
    categorySlug: "loans",
    subCategorySlug: "credit-score",
    listingType: "organic",
    featured: false,
    affiliateNetwork: "direct",
    affiliateUrl: "https://example.com/affiliate/sample-credit-score",
    description:
      "Illustrative placeholder listing for checking your credit report summary, active loan accounts, and repayment history.",
    features: [
      "Soft-inquiry credit report access (does not lower your score)",
      "Summary of credit utilization and repayment history",
      "Guidance on raising bureau disputes for inaccurate entries",
    ],
    fees: "Verify free annual report vs paid subscription tiers with provider",
    eligibility: "Requires PAN and mobile OTP verification",
    importantTerms:
      "Review the provider's data privacy notice before authorizing credit bureau retrieval.",
    risksAndNotes:
      "Placeholder sample entry. Scores vary slightly across CIBIL, Experian, Equifax, and CRIF High Mark.",
  },
  {
    id: 11,
    slug: "sample-family-health-insurance",
    name: "Sample Family Floater Health Plan",
    provider: "Sample General Insurer K",
    category: "Health Insurance",
    categorySlug: "insurance",
    subCategorySlug: "health-insurance",
    listingType: "sponsored",
    featured: false,
    affiliateNetwork: "vcommission",
    affiliateUrl: "https://example.com/affiliate/sample-health-insurance",
    description:
      "Illustrative placeholder listing for a family floater health insurance policy covering hospitalization and day-care procedures.",
    features: [
      "Cashless hospitalization at insurer network hospitals",
      "Individual or family floater sum insured structures",
      "Pre- and post-hospitalization coverage as per policy wording",
    ],
    fees: "Verify age-based premium, GST, and co-payment clauses with provider",
    eligibility: "Verify entry age and medical declaration norms with provider",
    importantTerms:
      "Waiting periods apply for specific illnesses and pre-existing diseases. Read policy brochure and exclusions carefully.",
    risksAndNotes:
      "Insurance is the subject matter of solicitation. Verify IRDAI registration of the insurer/intermediary.",
  },
  {
    id: 12,
    slug: "sample-pure-term-life-plan",
    name: "Sample Pure Term Life Protection Plan",
    provider: "Sample Life Insurer L",
    category: "Term Life Insurance",
    categorySlug: "insurance",
    subCategorySlug: "term-life-insurance",
    listingType: "organic",
    featured: false,
    affiliateNetwork: "direct",
    affiliateUrl: "https://example.com/affiliate/sample-term-insurance",
    description:
      "Illustrative placeholder listing for a pure protection term life policy designed to provide financial security to nominees.",
    features: [
      "Lump-sum or staggered nominee payout choices",
      "Optional critical illness or accidental benefit riders",
      "Online medical underwriting and policy servicing",
    ],
    fees: "Verify premium schedule based on age, cover, and policy term with provider",
    eligibility: "Verify income proof, age, and medical underwriting with provider",
    importantTerms:
      "Full and accurate disclosure of health and lifestyle habits is essential at proposal stage to avoid claim disputes.",
    risksAndNotes:
      "Insurance is the subject matter of solicitation. Verify IRDAI registration and latest public disclosures.",
  },
];

export function getProductsByCategory(categorySlug: PrimaryCategorySlug) {
  return AFFILIATE_PRODUCTS.filter((p) => p.categorySlug === categorySlug);
}

export function getProductsBySubCategory(subCategorySlug: string) {
  return AFFILIATE_PRODUCTS.filter(
    (p) => p.subCategorySlug === subCategorySlug || p.categorySlug === subCategorySlug
  );
}

export function getProductBySlug(slug: string) {
  return AFFILIATE_PRODUCTS.find((p) => p.slug === slug);
}

export function getFeaturedProducts() {
  return AFFILIATE_PRODUCTS.filter((p) => p.featured);
}
