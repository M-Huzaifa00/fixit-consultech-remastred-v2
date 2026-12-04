// Service-page content, copied word for word from Service-*.dc.html in the Claude Design canvas.
import { I } from "../fixit/data";

export type SvcKey = "book" | "cfo" | "tax" | "sys";

export const SVC_HREF: Record<SvcKey, string> = {
  book: "/services/bookkeeping-reporting",
  cfo: "/services/cfo-advisory",
  tax: "/services/tax-preparation-filing",
  sys: "/services/systems-cloud-setup",
};

export const SVC_ORDER: SvcKey[] = ["book", "cfo", "tax", "sys"];

/* Name, icon and one-line pitch used by the mega menu, drawer, footer and "Pairs well with". */
export const SVC_META: Record<SvcKey, { name: string; ico: string; pitch: string }> = {
  book: { name: "Bookkeeping & Reporting", ico: I.book, pitch: "Clean books, closed monthly, with reports you can act on." },
  cfo: { name: "CFO & Advisory", ico: I.trend, pitch: "Forecasts, runway, board reporting and fundraising support." },
  tax: { name: "Tax Preparation & Filing", ico: I.receipt, pitch: "Every deadline tracked and every return filed." },
  sys: { name: "Systems & Cloud Setup", ico: I.cloud, pitch: "QuickBooks, Xero, NetSuite, payroll and expense tools, connected." },
};

const ICO = {
  tag: "M3 12V4h8l10 10-8 8L3 12zM7.5 7.5h.01",
  scale: "M12 4v16M5 20h14M4 9l3-5 3 5a3 3 0 01-6 0zM14 9l3-5 3 5a3 3 0 01-6 0zM6 4h12",
  bars: "M4 19h16M7 16V10M12 16V6M17 16v-4",
  shield: "M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z",
  eye: "M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zM12 15a3 3 0 100-6 3 3 0 000 6z",
};
export const SVC_ICO = ICO;

type Card = { ico: string; h: string; p: string };
type Faq = { q: string; a: string; tbd?: boolean };

export type Svc = {
  title: string;
  name: string;
  h1: [string, string];
  sub: string;
  proof: [string, string][];
  incH: string;
  incLead: string;
  inc: Card[];
  stepsH: string;
  steps: { h: string; p: string }[];
  delH: string;
  delLead: string;
  del: string[];
  sheetT: string;
  sheet: [string, string][];
  note: string;
  quote: { q: string; ini: string; name: string; role: string };
  faqH: string;
  faq: Faq[];
  related: SvcKey[];
  ctaH: string;
  modalSub: string;
};

const STEPS_LEAD = "Five steps, each with a named person responsible.";
export { STEPS_LEAD };

export const WHO: Card[] = [
  { ico: I.rocket, h: "Startups", p: "Pre-seed to Series C: SAFEs, board reporting and fundraising." },
  { ico: I.layers, h: "Growing businesses", p: "Multi-entity books, cash flow and tax strategy." },
  { ico: I.folder, h: "Services and agencies", p: "Project-based reporting and margin by client." },
];

const OLENA = { q: "“I had a fantastic experience with Asad and the FixIT Consul-Tech team…”", ini: "OL", name: "Olena Lisiana", role: "Director Finance, Cast AI" };

export const SVC: Record<SvcKey, Svc> = {
  book: {
    title: "Bookkeeping & Reporting — FixIT Consul-Tech",
    name: "Bookkeeping & Reporting",
    h1: ["Books that close", "every month."],
    sub: "Your accountant categorizes, reconciles and closes your books each month, then sends reports with notes on what changed and why.",
    proof: [
      ["1000+", "businesses served"],
      ["250+", "finance experts"],
      ["QuickBooks, Xero, NetSuite", "systems we work in"],
    ],
    incH: "Everything a clean month needs.",
    incLead: "One team owns the whole close, so nothing falls between a bookkeeper, a reviewer and you.",
    inc: [
      { ico: ICO.tag, h: "Transaction categorization", p: "Every transaction coded to your chart of accounts, with rules set for your business." },
      { ico: ICO.scale, h: "Bank and card reconciliation", p: "Every account matched to its statement, to the cent." },
      { ico: I.cal, h: "Monthly close", p: "Accruals, deferrals and prepaids handled on a set checklist each month." },
      { ico: I.file, h: "Financial statements", p: "P&L, balance sheet and cash flow, every month." },
      { ico: I.sync, h: "Catch-up and clean-up", p: "Books that are months behind, brought current and reconciled." },
      { ico: I.layers, h: "Multi-entity books", p: "Separate entities kept clean and consolidated for one view." },
    ],
    stepsH: "How a month of bookkeeping works.",
    steps: [
      { h: "Connect your accounts", p: "Bank, card, payroll and payment feeds flow into your ledger. Nothing to upload." },
      { h: "Categorize", p: "Your accountant codes each transaction and flags anything unclear." },
      { h: "Reconcile", p: "Every account is matched to its statement before the close moves on." },
      { h: "CPA review", p: "A senior reviewer checks the close before anything reaches you." },
      { h: "Reports and a call", p: "Statements arrive with notes on what changed, and a call to walk through them." },
    ],
    delH: "What lands in your inbox each month.",
    delLead: "Reports written for the people reading them, not just the accountant who prepared them.",
    del: [
      "Profit and loss with month-over-month variance",
      "Balance sheet",
      "Cash flow statement",
      "Notes on what changed and why",
      "Close checklist, signed off",
    ],
    sheetT: "Monthly report, November",
    sheet: [
      ["Revenue", "$412,880"],
      ["Cost of revenue", "$121,034"],
      ["Gross margin", "70.7%"],
      ["Operating expenses", "$236,410"],
      ["Net income", "$55,436"],
    ],
    note: "Gross margin up 1.8 points: hosting costs fell after the October contract change.",
    quote: OLENA,
    faqH: "Questions about bookkeeping & reporting",
    faq: [
      { q: "Which accounting software do you work in?", a: "QuickBooks, Xero and NetSuite. If you use something else, we can talk through moving to one of them." },
      { q: "Can you catch up books that are months behind?", a: "Yes. We bring the books current, reconcile every account and then move you onto the monthly close." },
      { q: "When will I get my reports each month?", a: "Confirm the close timeline, for example \"by business day X\".", tbd: true },
      { q: "Who actually works on my books?", a: "A dedicated pod: an accountant who does the work, a senior reviewer who checks it, and a lead you can call." },
      { q: "Do you work with startups?", a: "Yes. From pre-seed to Series C, including SAFE accounting and investor-ready reporting." },
    ],
    related: ["cfo", "tax", "sys"],
    ctaH: "Meet the team who’d run your books.",
    modalSub: "About bookkeeping & reporting. Tell us a little about your business.",
  },
  cfo: {
    title: "CFO & Advisory — FixIT Consul-Tech",
    name: "CFO & Advisory",
    h1: ["A CFO’s view", "of your numbers."],
    sub: "Forecasts, runway and board-ready reporting from the same team that keeps your books, so the advice starts from numbers they already trust.",
    proof: [
      ["1000+", "businesses served"],
      ["Pre-seed to Series C", "startups we support"],
      ["250+", "finance experts"],
    ],
    incH: "Finance leadership, without the full-time hire.",
    incLead: "Fractional CFO work that sits on top of clean books, not a spreadsheet built in a vacuum.",
    inc: [
      { ico: I.trend, h: "Cash flow forecasting", p: "A rolling forecast that updates as each month closes." },
      { ico: ICO.bars, h: "Burn and runway", p: "Know how many months you have and what changes it." },
      { ico: ICO.scale, h: "Budget vs. actuals", p: "See where spend drifted from plan, line by line." },
      { ico: I.file, h: "Board and investor reporting", p: "Monthly or quarterly packs your board can read in minutes." },
      { ico: I.rocket, h: "Fundraising support", p: "Financials, models and a data room ready for diligence." },
      { ico: I.grid, h: "KPI dashboards", p: "MRR, margins and the metrics your industry runs on." },
    ],
    stepsH: "From clean books to clear decisions.",
    steps: [
      { h: "Baseline from your books", p: "We start from your closed months, so the model matches reality." },
      { h: "Build the model", p: "Revenue, hiring and spend drivers, with scenarios you can compare." },
      { h: "Monthly review", p: "Actuals replace forecast each month and the model rolls forward." },
      { h: "Board-ready pack", p: "Metrics, variance and commentary in one document." },
      { h: "Decision call", p: "Talk through hiring, spend, pricing or the next raise with your advisor." },
    ],
    delH: "What you get from your CFO team.",
    delLead: "Short, decision-ready outputs, not a 40-tab model nobody opens.",
    del: [
      "Rolling 12-month forecast",
      "Runway and burn at current plan",
      "Scenario comparisons",
      "Board or investor update",
      "Decision call with your advisor",
    ],
    sheetT: "Board update, November",
    sheet: [
      ["Runway at current plan", "20.6 months"],
      ["Net burn, trailing 3 months", "$62,800"],
      ["MRR growth", "+6.1% MoM"],
      ["Hiring plan impact", "−2.4 months"],
      ["Cash at month end", "$1.29M"],
    ],
    note: "Hiring two engineers in Q1 brings runway to 18.2 months. Still above the 18-month target.",
    quote: OLENA,
    faqH: "Questions about CFO & Advisory",
    faq: [
      { q: "Is this a full-time CFO?", a: "No. It is fractional CFO support: the strategic work of a CFO, sized to where your company is now." },
      { q: "Do I need FixIT bookkeeping as well?", a: "Confirm whether CFO & Advisory is offered on its own or only with bookkeeping.", tbd: true },
      { q: "Can you help with fundraising?", a: "Yes. We prepare financials, models and data-room material for investors, from SAFEs to priced rounds." },
      { q: "How often do we meet?", a: "Confirm the meeting cadence, for example monthly plus board prep.", tbd: true },
      { q: "Which metrics do you track?", a: "It depends on your industry: MRR and burn for SaaS, per-property P&L for real estate, payer mix for healthcare and so on." },
    ],
    related: ["book", "tax", "sys"],
    ctaH: "Meet the team who’d run your numbers.",
    modalSub: "About CFO & Advisory. Tell us a little about your business.",
  },
  tax: {
    title: "Tax Preparation & Filing — FixIT Consul-Tech",
    name: "Tax Preparation & Filing",
    h1: ["Every deadline tracked.", "Every return filed."],
    sub: "Tax preparation built on books that are already clean, with every deadline on one calendar you can see.",
    proof: [
      ["1000+", "businesses served"],
      ["Since 2016", "preparing and filing"],
      ["5.0", "on Capterra and GetApp"],
    ],
    incH: "Tax work that starts from clean books.",
    incLead: "Because we keep the books, tax season is a review, not a scramble for documents.",
    inc: [
      { ico: I.file, h: "Business tax returns", p: "Preparation and filing for your business entity." },
      { ico: I.cal, h: "Quarterly estimates", p: "Estimated payments calculated and scheduled on time." },
      { ico: I.users, h: "1099s and W-2s", p: "Year-end information returns prepared and filed." },
      { ico: I.trend, h: "Tax planning", p: "Strategy through the year, not just at filing time." },
      { ico: ICO.shield, h: "Audit support", p: "Records, answers and a team beside you if you are audited." },
      { ico: ICO.eye, h: "Deadline calendar", p: "Every due date tracked in one place, with reminders." },
    ],
    stepsH: "How tax season runs with FixIT.",
    steps: [
      { h: "Books reviewed", p: "We confirm the year’s books are closed and reconciled." },
      { h: "Planning check-in", p: "We look for deductions, credits and timing decisions before year end." },
      { h: "Prepare and review", p: "Returns are prepared, then reviewed by a second preparer." },
      { h: "File", p: "Returns filed, with copies and confirmations sent to you." },
      { h: "Track the next deadline", p: "Estimates and next year’s dates go straight onto your calendar." },
    ],
    delH: "What you receive.",
    delLead: "Filed returns, plain-English notes and a calendar so nothing sneaks up on you.",
    del: [
      "Filed federal and state returns [confirm scope]",
      "Quarterly estimate schedule",
      "Year-end 1099s and W-2s",
      "Tax planning notes",
      "A calendar of every upcoming deadline",
    ],
    sheetT: "Tax summary, this year",
    sheet: [
      ["Federal return", "Filed"],
      ["State return", "Filed"],
      ["Q1–Q3 estimates", "Paid"],
      ["1099s issued", "24"],
      ["Next deadline", "Jan 15"],
    ],
    note: "Q4 estimate scheduled for Jan 12. No action needed from you.",
    quote: {
      q: "“Outstanding support and professionalism from Asad Khan & the FixIT Consul-Tech team…”",
      ini: "BP",
      name: "Brenda Paul",
      role: "Executive Director, Gander Boys and Girls",
    },
    faqH: "Questions about tax preparation & filing",
    faq: [
      { q: "Which returns do you prepare?", a: "Confirm entity types and states covered.", tbd: true },
      { q: "Do you prepare individual returns for owners?", a: "Confirm whether owner or individual returns are included.", tbd: true },
      { q: "Do you help if we are audited?", a: "Yes. We provide audit support, from pulling records to answering questions with you." },
      { q: "What do you need from me?", a: "If we keep your books, very little: mostly ownership details, prior-year returns and any notices you receive." },
      { q: "When should we start?", a: "Before year end, so planning decisions can still make a difference." },
    ],
    related: ["book", "cfo", "sys"],
    ctaH: "Meet the team who’d file your taxes.",
    modalSub: "About tax preparation & filing. Tell us a little about your business.",
  },
  sys: {
    title: "Systems & Cloud Setup — FixIT Consul-Tech",
    name: "Systems & Cloud Setup",
    h1: ["Your finance", "stack, connected."],
    sub: "We set up, migrate and connect QuickBooks, Xero, NetSuite, payroll and expense tools, so data flows into your books on its own.",
    proof: [
      ["QuickBooks, Xero, NetSuite", "accounting systems"],
      ["Payroll and expenses", "tools we connect"],
      ["1000+", "businesses served"],
    ],
    incH: "Set up once. Clean from then on.",
    incLead: "Systems designed by the accountants who will use them, so reports come out right the first time.",
    inc: [
      { ico: I.cloud, h: "Accounting system setup", p: "QuickBooks, Xero or NetSuite configured for how you work." },
      { ico: I.layers, h: "NetSuite implementation", p: "From scoping to go-live, including financial clean-up." },
      { ico: I.sync, h: "Migrations", p: "Move between systems without losing history." },
      { ico: I.users, h: "Payroll setup", p: "Payroll connected so wages and taxes post correctly." },
      { ico: I.card, h: "Expense tools", p: "Cards, receipts and approvals flowing into the ledger." },
      { ico: I.grid, h: "Chart of accounts", p: "A structure that matches the reports you need." },
    ],
    stepsH: "How a systems project runs.",
    steps: [
      { h: "Audit your stack", p: "We map the tools you use today and where data gets stuck." },
      { h: "Plan the setup", p: "Systems, integrations, chart of accounts and a timeline." },
      { h: "Set up and migrate", p: "Configure the systems and move your history across." },
      { h: "Connect everything", p: "Bank feeds, payroll and expense tools linked to the ledger." },
      { h: "Run the first close", p: "We close a month on the new stack to prove it works." },
    ],
    delH: "What you have when we are done.",
    delLead: "A stack that keeps working after the project ends.",
    del: [
      "Configured accounting system",
      "Connected bank, payroll and expense feeds",
      "Clean chart of accounts",
      "Migrated history, reconciled",
      "A first month closed on the new stack",
    ],
    sheetT: "Go-live checklist",
    sheet: [
      ["Accounting system", "NetSuite"],
      ["Bank and card feeds", "6 connected"],
      ["Payroll", "Connected"],
      ["Expense tool", "Connected"],
      ["History migrated", "3 years, reconciled"],
    ],
    note: "All feeds reconciled after migration. First close on the new stack completed.",
    quote: {
      q: "“The FixIT Consul-Tech team excelled in our NetSuite implementation and financial clean-up…”",
      ini: "KA",
      name: "Kristoff Albanese",
      role: "Director of Operations, GraduationSource",
    },
    faqH: "Questions about systems & cloud setup",
    faq: [
      { q: "Which systems do you set up?", a: "QuickBooks, Xero and NetSuite, plus payroll and expense tools that connect to them." },
      { q: "Can you move us from QuickBooks to NetSuite?", a: "Yes. We plan the migration, move your history and reconcile it before go-live." },
      { q: "Will we lose our historical data?", a: "Confirm the migration approach and how much history moves across.", tbd: true },
      { q: "Do you train our team?", a: "Confirm whether training or handover sessions are included.", tbd: true },
      { q: "What happens after setup?", a: "Many clients move straight onto monthly bookkeeping with us, on the system we just set up." },
    ],
    related: ["book", "cfo", "tax"],
    ctaH: "Meet the team who’d set up your stack.",
    modalSub: "About systems & cloud setup. Tell us a little about your business.",
  },
};

/* Hero panel data */
export const LEDGER_POOL = [
  { d: "Dec 02", n: "Customer payment, INV-1042", a: "+$18,500.00", pos: true },
  { d: "Dec 02", n: "Cloud hosting", a: "−$4,812.40" },
  { d: "Dec 01", n: "Payroll run", a: "−$42,310.18" },
  { d: "Dec 01", n: "Office lease", a: "−$6,200.00" },
  { d: "Nov 30", n: "Design contractor", a: "−$3,150.00" },
  { d: "Nov 30", n: "Software subscriptions", a: "−$1,284.00" },
  { d: "Nov 29", n: "Card payment refund", a: "+$212.50", pos: true },
];

export const SCENARIOS = [
  { n: "Current plan", r: 20.6, d: "M200 86 C250 92 300 104 350 122 S420 150 460 168" },
  { n: "Hire 2 in Q1", r: 18.2, d: "M200 86 C240 100 290 124 340 148 S410 182 440 196" },
  { n: "Raise in Q2", r: 31.4, d: "M200 86 C250 96 290 108 320 112 L330 52 C370 58 420 70 460 82" },
];

export const TAX_DATES = [
  { d: "Jan 31", n: "1099s and W-2s" },
  { d: "Mar 15", n: "Partnership and S-corp returns" },
  { d: "Apr 15", n: "C-corp returns and Q1 estimates" },
  { d: "Sep 15", n: "Q3 estimated taxes" },
];

export const HUB_NODES = [
  { ab: "QB", n: "QuickBooks", c: "#117A5F" },
  { ab: "X", n: "Xero", c: "#2174BA" },
  { ab: "NS", n: "NetSuite", c: "#0D2138" },
  { ab: "PR", n: "Payroll", c: "#174A80" },
  { ab: "EX", n: "Expenses", c: "#1B5F99" },
  { ab: "BF", n: "Bank feeds", c: "#117A5F" },
];
