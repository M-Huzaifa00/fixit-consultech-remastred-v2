// Content and icon paths, ported verbatim from the Claude Design canvas.

export const P = {
  asad: "/images/asad.jpg",
  azfar: "/images/azfar.jpg",
  waqas: "/images/waqas.jpg",
  saad: "/images/saad.jpg",
  logoWhite: "/images/logo-white.png",
  logo: "/images/logo-color.png",
} as const;

export type PersonKey = "asad" | "azfar" | "waqas" | "saad";

export const I = {
  arrow: "M5 12h14M13 6l6 6-6 6",
  check: "M5 12.5l4.5 4.5L19 7.5",
  chev: "M6 9l6 6 6-6",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6L6 18",
  star: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z",
  book: "M5 4.5A1.5 1.5 0 016.5 3H19v15H6.5A1.5 1.5 0 005 19.5v-15zM5 19.5A1.5 1.5 0 006.5 21H19M9 7h6M9 11h6",
  trend: "M4 17l6-6 4 4 6-6M14 9h6v6",
  receipt: "M6 3h12v18l-3-2-3 2-3-2-3 2V3zM9 8h6M9 12h6M9 16h3",
  cloud: "M7 18a4 4 0 01-.9-7.9A6 6 0 0117.6 9 4.5 4.5 0 0117 18H7z",
  code: "M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14",
  brief: "M4 8h16v11H4zM9 8V5h6v3M4 13h16",
  building: "M4 21V5l8-3v19M12 9h8v12M7 8h2M7 12h2M7 16h2M15 13h2M15 17h2M3 21h18",
  paw: "M12 13.5c-3 0-5 2.6-5 4.6 0 1.4 1.1 1.9 2.4 1.9 1 0 1.6-.6 2.6-.6s1.6.6 2.6.6c1.3 0 2.4-.5 2.4-1.9 0-2-2-4.6-5-4.6zM6 11a1.5 2 0 103 0 1.5 2 0 10-3 0zM15 11a1.5 2 0 103 0 1.5 2 0 10-3 0zM8.5 6.5a1.5 2 0 103 0 1.5 2 0 10-3 0zM12.5 6.5a1.5 2 0 103 0 1.5 2 0 10-3 0z",
  pulse: "M3 12h4l2-5 4 10 2-5h6",
  lock: "M6 11h12v10H6zM8.5 11V7.5a3.5 3.5 0 017 0V11M12 15v2",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z",
  mail: "M4 6h16v12H4zM4 7l8 6 8-6",
  users: "M16 19v-1a4 4 0 00-4-4H7a4 4 0 00-4 4v1M9.5 10a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM21 19v-1a4 4 0 00-3-3.9M15.5 3.2a3.5 3.5 0 010 6.6",
  zap: "M13 3L4 14h7l-1 7 9-11h-7l1-7z",
  bank: "M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18",
  card: "M3 6h18v12H3zM3 10h18M7 15h4",
  file: "M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6",
  video: "M3 7h12v10H3zM15 10l6-3v10l-6-3",
  cal: "M4 6h16v15H4zM4 10h16M8 3v4M16 3v4",
  rocket: "M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2M9 15l-3-3c1-4 5-9 12-9 0 7-5 11-9 12zM14 10a1.5 1.5 0 100-3 1.5 1.5 0 000 3z",
  layers: "M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5",
  folder: "M3 7h7l2 2h9v10H3z",
  info: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 11v5M12 8h.01",
  grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  sync: "M4 12a8 8 0 0114-5.3L20 9M20 4v5h-5M20 12a8 8 0 01-14 5.3L4 15M4 20v-5h5",
};

export const HEADLINE = ["Books closed.", "Taxes filed.", "Decisions clear."];

export const STEPS = [
  { short: "Sync feeds", t: "Sync bank & card feeds", who: "Automated", d: "Bank, card, payroll and payment feeds flow into your ledger on their own. Nothing to upload, nothing to chase.", tags: ["Bank feeds", "Cards", "Payroll"] },
  { short: "Categorize", t: "Categorize every transaction", who: "Your accountant", d: "Each transaction is coded to your chart of accounts, with rules set up for how your business actually works.", tags: ["Chart of accounts", "Rules"] },
  { short: "Reconcile", t: "Reconcile to the cent", who: "Your accountant", d: "Every account is matched to its statement. Anything that doesn’t tie out is flagged to you in plain English.", tags: ["Bank", "Cards", "Loans"] },
  { short: "CPA review", t: "CPA review", who: "Senior reviewer", d: "A second set of senior eyes checks accruals, deferrals and variances before anything reaches you.", tags: ["Accruals", "Variance notes"] },
  { short: "Reports", t: "Reports delivered", who: "Your pod", d: "P&L, balance sheet and cash flow — with short notes on what changed and why it matters.", tags: ["P&L", "Balance sheet", "Cash flow"] },
  { short: "CFO call", t: "CFO call", who: "Your advisor", d: "Walk through the numbers with your advisor and decide what to do next: hiring, spend, fundraising, tax.", tags: ["Runway", "Planning"] },
];

export const MEGA_SVC = [
  { t: "Bookkeeping & Reporting", d: "Clean books, closed monthly, reports you can act on.", ico: I.book, href: "/services/bookkeeping-reporting" },
  { t: "CFO & Advisory", d: "Forecasts, runway, board and fundraising support.", ico: I.trend, href: "/services/cfo-advisory" },
  { t: "Tax Preparation & Filing", d: "Every deadline tracked, every return filed.", ico: I.receipt, href: "/services/tax-preparation-filing" },
  { t: "Systems & Cloud Setup", d: "QuickBooks, Xero, NetSuite, payroll and expense tools.", ico: I.cloud, href: "/services/systems-cloud-setup" },
];

export const MEGA_IND = [
  { t: "SaaS & Tech", d: "MRR, burn and runway your board trusts.", ico: I.code, i: 0 },
  { t: "CPA firms", d: "White-label monthly bookkeeping.", ico: I.brief, i: 1 },
  { t: "Real Estate", d: "P&L for every property.", ico: I.building, i: 2 },
  { t: "Veterinary Practices", d: "Revenue and margin by clinic.", ico: I.paw, i: 3 },
  { t: "Healthcare", d: "Payer mix and collections.", ico: I.pulse, i: 4 },
  { t: "All industries", d: "See how we tailor the close.", ico: I.grid, i: 0 },
];

export const LOGOS = [
  { n: "Cast AI", m: "C" },
  { n: "Neurotech", m: "N" },
  { n: "Healthicity", m: "H" },
  { n: "Ruya", m: "R" },
  { n: "GraduationSource", m: "G" },
];

export const FEEDS = [
  { n: "Operating account", s: "214 bank transactions", ico: I.bank },
  { n: "Corporate cards", s: "152 card transactions", ico: I.card },
  { n: "Payroll", s: "2 payroll runs", ico: I.users },
  { n: "Payment processor", s: "44 payouts", ico: I.cloud },
];

export const CATS = [
  { n: "Cloud hosting", a: "−$4,812.40", c: "Hosting" },
  { n: "Office lease", a: "−$6,200.00", c: "Rent" },
  { n: "Design contractor", a: "−$3,150.00", c: "Contract labor" },
  { n: "Customer payment", a: "+$18,500.00", c: "Revenue" },
  { n: "Software subscriptions", a: "−$1,284.00", c: "Software" },
];

export const REVIEW = [
  { n: "Accruals posted", s: "Done", ok: true },
  { n: "Deferred revenue rolled forward", s: "Done", ok: true },
  { n: "Prepaids amortized", s: "Done", ok: true },
  { n: "Variance notes", s: "In progress", ok: false },
];

export const REPORTS = [
  { n: "Profit & loss", s: "Delivered Dec 5" },
  { n: "Balance sheet", s: "Delivered Dec 5" },
  { n: "Cash flow", s: "Delivered Dec 5" },
];

export const ACTS: { who: string; k: PersonKey | null; t: string }[] = [
  { who: "FixIT", k: null, t: "synced 4 feeds with 412 new transactions" },
  { who: "Saad", k: "saad", t: "categorized 398 of 412 transactions" },
  { who: "Saad", k: "saad", t: "reconciled the operating account to a $0.00 difference" },
  { who: "Waqas", k: "waqas", t: "started review: accruals, deferrals, variances" },
  { who: "Waqas", k: "waqas", t: "delivered P&L, balance sheet and cash flow" },
  { who: "Asad", k: "asad", t: "booked your CFO call for Thursday, 10:00 AM" },
];

export const MANIFESTO =
  "Most firms hand you a spreadsheet after the month is over. We give you a finance team you can watch at work — books closed, taxes filed, and a real person on the call when it’s time to decide.";

export const AGENDA = ["Runway at current burn", "Impact of two Q1 hires", "Q4 estimated tax payment"];

export const POOL: { d: string; n: string; c: string; a: string; pos?: boolean }[] = [
  { d: "Dec 02", n: "Customer payment, INV-1042", c: "Revenue", a: "+$18,500.00", pos: true },
  { d: "Dec 02", n: "Cloud hosting", c: "COGS", a: "−$4,812.40" },
  { d: "Dec 01", n: "Payroll run", c: "Payroll", a: "−$42,310.18" },
  { d: "Dec 01", n: "Office lease", c: "Rent", a: "−$6,200.00" },
  { d: "Nov 30", n: "Design contractor", c: "Contract labor", a: "−$3,150.00" },
  { d: "Nov 30", n: "Software subscriptions", c: "Software", a: "−$1,284.00" },
  { d: "Nov 29", n: "Card payment refund", c: "Refunds", a: "+$212.50", pos: true },
  { d: "Nov 29", n: "Team offsite travel", c: "Travel", a: "−$2,940.00" },
];

export const TAX = [
  { d: "Jan 31", n: "1099s & W-2s" },
  { d: "Mar 15", n: "Partnership & S-corp returns" },
  { d: "Apr 15", n: "C-corp & individual returns" },
  { d: "Sep 15", n: "Q3 estimated taxes" },
];

export const INTS = [
  { n: "QuickBooks", m: "QB", bg: "#117A5F" },
  { n: "Xero", m: "X", bg: "#2174BA" },
  { n: "NetSuite", m: "NS", bg: "#0D2138" },
  { n: "Payroll", m: "PR", bg: "#174A80" },
  { n: "Expense tools", m: "EX", bg: "#1B5F99" },
  { n: "Bank feeds", m: "BF", bg: "#117A5F" },
];

export type Kpi = { l: string; v: number; pre: string; suf: string; dec: number; d: string; dc: string };

export const INDS: {
  n: string; tab: string; ico: string; dash: string; h: string; p: string; li: string[]; cta: string; href: string; kpis: Kpi[];
}[] = [
  { n: "SaaS & Tech", tab: "SaaS", ico: I.code, dash: "SaaS dashboard, November", h: "Metrics your board actually asks for.", p: "Revenue recognition, deferred revenue and burn — closed monthly, so your MRR, burn and runway are always investor-ready.", li: ["SAFEs, notes and cap-table-ready books", "Board and investor reporting packs", "Runway modeling for your next raise"], cta: "See SaaS accounting", href: "https://fixitconsultech.com/industries/saas-tech", kpis: [{ l: "MRR", v: 184.2, pre: "$", suf: "K", dec: 1, d: "+6.1% MoM", dc: "#117A5F" }, { l: "Net burn", v: 62.8, pre: "$", suf: "K", dec: 1, d: "−4.2% MoM", dc: "#117A5F" }, { l: "Runway", v: 22, pre: "", suf: " mo", dec: 0, d: "At current burn", dc: "#475467" }] },
  { n: "CPA firms", tab: "CPA firms", ico: I.brief, dash: "White-label close checklist", h: "Your brand. Our team. Every client closed.", p: "We run monthly bookkeeping behind your firm’s name, so you take on more clients without hiring for the close.", li: ["White-label deliverables under your brand", "Standardized monthly close checklist", "Review-ready files before you sign off"], cta: "See CPA firm partnerships", href: "https://fixitconsultech.com/industries/cpa-firms", kpis: [{ l: "Clients closed", v: 38, pre: "", suf: " / 42", dec: 0, d: "November", dc: "#475467" }, { l: "On-time rate", v: 98, pre: "", suf: "%", dec: 0, d: "Last 6 months", dc: "#117A5F" }, { l: "Avg. close", v: 6.5, pre: "", suf: " days", dec: 1, d: "−1.2 days", dc: "#117A5F" }] },
  { n: "Real Estate", tab: "Real Estate", ico: I.building, dash: "Portfolio P&L, November", h: "A P&L for every property, not just the portfolio.", p: "Rents, expenses and NOI tracked property by property and entity by entity — ready for lenders and partners.", li: ["Per-property and per-entity books", "NOI and cash flow by asset", "Lender and partner reporting"], cta: "See real estate accounting", href: "https://fixitconsultech.com/industries/real-estate", kpis: [{ l: "Portfolio NOI", v: 96.4, pre: "$", suf: "K", dec: 1, d: "+3.8% MoM", dc: "#117A5F" }, { l: "Occupancy", v: 94.2, pre: "", suf: "%", dec: 1, d: "+1.1 pts", dc: "#117A5F" }, { l: "Properties", v: 12, pre: "", suf: "", dec: 0, d: "4 entities", dc: "#475467" }] },
  { n: "Veterinary Practices", tab: "Veterinary", ico: I.paw, dash: "Clinic revenue, November", h: "See every clinic on its own line.", p: "Revenue, margin and payroll tracked clinic by clinic, so you know which locations carry the group.", li: ["Revenue and margin per clinic", "Payroll and inventory tracking", "Multi-location consolidation"], cta: "See veterinary accounting", href: "https://fixitconsultech.com/industries/veterinary", kpis: [{ l: "Group revenue", v: 412, pre: "$", suf: "K", dec: 0, d: "+5.4% MoM", dc: "#117A5F" }, { l: "Clinics", v: 4, pre: "", suf: "", dec: 0, d: "Consolidated", dc: "#475467" }, { l: "Avg. visit", v: 186, pre: "$", suf: "", dec: 0, d: "+$9 MoM", dc: "#117A5F" }] },
  { n: "Healthcare", tab: "Healthcare", ico: I.pulse, dash: "Collections, November", h: "Know where every dollar comes from.", p: "Payer mix, collections and A/R aging closed monthly, so cash surprises show up early — not at tax time.", li: ["Payer mix and collections tracking", "A/R aging and denial trends", "Provider-level reporting"], cta: "See healthcare accounting", href: "https://fixitconsultech.com/industries/healthcare", kpis: [{ l: "Net collections", v: 1.28, pre: "$", suf: "M", dec: 2, d: "+2.9% MoM", dc: "#117A5F" }, { l: "Days in A/R", v: 34, pre: "", suf: "", dec: 0, d: "−3 days", dc: "#117A5F" }, { l: "Denial rate", v: 4.1, pre: "", suf: "%", dec: 1, d: "−0.6 pts", dc: "#117A5F" }] },
];

export const SAAS_BARS = [52, 58, 63, 69, 76, 86];

export const CPA_ROWS = [
  { n: "Client 01, dental group", c: "Nov", r: "Yes", s: "Delivered", cc: "fx-chip-ok" },
  { n: "Client 02, retail LLC", c: "Nov", r: "Yes", s: "Delivered", cc: "fx-chip-ok" },
  { n: "Client 03, construction", c: "Nov", r: "In review", s: "Reviewing", cc: "fx-chip-b" },
  { n: "Client 04, agency", c: "Nov", r: "—", s: "Reconciling", cc: "fx-chip-g" },
];

export const RE_ROWS = [
  { n: "Property 01, 24 units", rv: "$58.2K", ex: "$21.4K", noi: "$36.8K" },
  { n: "Property 02, 16 units", rv: "$39.6K", ex: "$15.1K", noi: "$24.5K" },
  { n: "Property 03, Retail", rv: "$31.0K", ex: "$9.8K", noi: "$21.2K" },
  { n: "Property 04, 8 units", rv: "$20.3K", ex: "$6.4K", noi: "$13.9K" },
];

export const VET_ROWS = [
  { n: "Clinic 01", v: "$148K", w: "100%" },
  { n: "Clinic 02", v: "$112K", w: "76%" },
  { n: "Clinic 03", v: "$86K", w: "58%" },
  { n: "Clinic 04", v: "$66K", w: "45%" },
];

export const PAYER = [
  { n: "Commercial", w: "46%", c: "#2174BA" },
  { n: "Medicare", w: "28%", c: "#1B5F99" },
  { n: "Medicaid", w: "16%", c: "#A9CDEA" },
  { n: "Self-pay", w: "10%", c: "#0D2138" },
];

export const STAGES = [
  { tag: "Pre-seed → Series C", t: "Startups", p: "Investor-ready books from your first SAFE through your Series C.", li: ["SAFE & convertible note accounting", "Board and investor reporting", "Fundraising-ready financials", "Burn and runway modeling"], cta: "See pricing for startups", theme: "" },
  { tag: "Multi-entity", t: "Growing businesses", p: "More entities, more cash to manage, more tax to plan around.", li: ["Multi-entity consolidation", "Cash flow forecasting", "Tax strategy and planning", "Controller-level review"], cta: "See pricing for growing businesses", theme: "is-soft" },
  { tag: "Project-based", t: "Services & agencies", p: "Know which clients and projects actually make you money.", li: ["Project-based reporting", "Margin by client and project", "Billing and A/R follow-up", "Payroll setup and support"], cta: "See pricing for agencies", theme: "is-navy" },
];

export const STACK = [
  { n: "QuickBooks Online", m: "QB", bg: "#117A5F", s: "Synced" },
  { n: "Bank & card feeds", m: "BF", bg: "#117A5F", s: "Synced" },
  { n: "Payroll", m: "PR", bg: "#174A80", s: "Synced" },
  { n: "Expense tool", m: "EX", bg: "#1B5F99", s: "Synced" },
];

export const ACL = [
  { r: "Owner", s: "Everything", on: true },
  { r: "FixIT accountant", s: "Books & reports", on: true },
  { r: "Investor", s: "Reports only", on: true },
  { r: "Contractor", s: "No access", on: false },
];

export const SCALE_SVCS = [
  { n: "Monthly bookkeeping", at: 2 },
  { n: "Financial reporting", at: 2 },
  { n: "Systems setup", at: 2 },
  { n: "Payroll & expense tools", at: 8 },
  { n: "Tax prep & filing", at: 8 },
  { n: "Cash flow forecasting", at: 20 },
  { n: "Board reporting", at: 30 },
  { n: "Fractional CFO", at: 45 },
  { n: "Multi-entity & audit support", at: 70 },
];

export const TEAM: { n: string; r: string; l: string; k: PersonKey }[] = [
  { n: "Asad Khan", r: "CEO & Founder", l: "Founded FixIT Consul-Tech and leads strategy and key client relationships.", k: "asad" },
  { n: "Azfar", r: "Chief Operating Officer", l: "Runs day-to-day operations, so every engagement is delivered on time.", k: "azfar" },
  { n: "Waqas", r: "Head of Accounting & Finance", l: "Leads the team behind every client’s close, reporting and tax.", k: "waqas" },
  { n: "Saad", r: "Corporate Controller", l: "Owns controls, reconciliations and investor-ready reporting.", k: "saad" },
];

export const CITIES = [
  { c: "Miami Lakes", r: "Florida, US", tz: "America/New_York" },
  { c: "Houston", r: "Texas, US", tz: "America/Chicago" },
  { c: "Vancouver", r: "British Columbia, CA", tz: "America/Vancouver" },
  { c: "Islamabad", r: "Pakistan", tz: "Asia/Karachi" },
];

export const TST = [
  { q: "The FixIT Consul-Tech team excelled in our NetSuite implementation and financial clean-up…", n: "Kristoff Albanese", r: "Director of Operations", co: "GraduationSource", m: "G", ini: "KA", chip: "NetSuite implementation & clean-up" },
  { q: "Outstanding support and professionalism from Asad Khan & the FixIT Consul-Tech team…", n: "Brenda Paul", r: "Executive Director", co: "Gander Boys and Girls", m: "G", ini: "BP", chip: "Audit support" },
  { q: "I had a fantastic experience with Asad and the FixIT Consul-Tech team…", n: "Olena Lisiana", r: "Director Finance", co: "Cast AI", m: "C", ini: "OL", chip: "Recommended for SaaS" },
];

export const SPENDS = ["Under $25K", "$25K–$75K", "$75K–$150K", "$150K–$300K", "$300K–$500K", "$500K+"];

export const PLANS = [
  { n: "[Plan name 1]", p: "[$ price]", d: "For early-stage teams with simple books.", li: ["Monthly bookkeeping & close", "Monthly financial reports", "Dedicated accountant", "Tax prep add-on"] },
  { n: "[Plan name 2]", p: "[$ price]", d: "For growing teams with more moving parts.", li: ["Everything in [Plan 1]", "Payroll & expense tools", "Cash flow forecasting", "Quarterly advisory call"] },
  { n: "[Plan name 3]", p: "[$ price]", d: "For multi-entity and investor-backed companies.", li: ["Everything in [Plan 2]", "Multi-entity consolidation", "Board & investor reporting", "Monthly CFO call"] },
  { n: "[Custom plan]", p: "Custom", d: "Built around your entities, systems and team.", li: ["Dedicated controller pod", "Fractional CFO", "Audit support", "Custom reporting"] },
];

export const RES = [
  { cat: "Startups", t: "[Read time]", h: "How to account for SAFEs before your priced round", ico: I.rocket, bg: "linear-gradient(160deg,#DCECF8,#F3F8FC)", dot: "#2174BA", lines: ["78%", "62%", "70%"] },
  { cat: "Growing businesses", t: "[Read time]", h: "The multi-entity close: a checklist for growing companies", ico: I.layers, bg: "linear-gradient(160deg,#E7F6F1,#F4F6F8)", dot: "#159875", lines: ["70%", "84%", "56%"] },
  { cat: "CFO & Advisory", t: "[Read time]", h: "What a fractional CFO actually does in month one", ico: I.trend, bg: "linear-gradient(160deg,#EAF3FA,#F4F6F8)", dot: "#1B5F99", lines: ["60%", "74%", "80%"] },
];

export const PHONE = "(321) 788-3937";
export const PHONE_HREF = "tel:+13217883937";
