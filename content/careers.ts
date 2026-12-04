/* Careers page content. Everything here comes from fixitconsultech.com/career-2 and its two job
   pages. To add a role, add an entry to ROLES; the board, the role cards, the application form and
   the JobPosting data all read from it.

   A line written as { tbd: "…" } is something the client still has to confirm. It renders as a
   visible dashed placeholder and is never sent to search engines. */

export type Line = string | { tbd: string };

export type Role = {
  /* used for the anchor (#role-<id>) and the form value */
  id: string;
  title: string;
  category: string;
  location: string;
  /* tag chip on the role card */
  tag: { label: string; icon: "star" | "cap" };
  /* board row */
  icon: "brief" | "cap";
  board: { reqs: string[] };
  /* segmented control option that matches this role */
  matchLabel: string;
  employmentType: Line;
  summary: string;
  doItems: Line[];
  bring: Line[];
  get: Line[];
};

export const ROLES: Role[] = [
  {
    id: "exec",
    title: "Accounts Executive",
    category: "Accounting & Finance",
    location: "Miami Lakes, FL",
    tag: { label: "Experienced", icon: "star" },
    icon: "brief",
    board: { reqs: ["1+ years", "Article experience", "ACCA, CA-Inter or ICMA"] },
    matchLabel: "1+ years’ experience",
    employmentType: { tbd: "Confirm employment type" },
    summary:
      "Handle accounts payable and receivable, reconciliations and financial reporting, and keep every entry compliant with accounting standards.",
    doItems: [
      "Manage accounts payable and receivable",
      "Perform account reconciliations",
      "Prepare financial reporting",
      "Keep work compliant with accounting standards",
    ],
    bring: ["1+ years of experience", "Article experience", "ACCA, CA-Inter or ICMA qualification", "Strong software skills", "Attention to detail"],
    get: ["Competitive salary and perks", { tbd: "Confirm the benefits to list" }],
  },
  {
    id: "intern",
    title: "Accounting Interns",
    category: "Accounting & Finance",
    location: "Miami Lakes, FL",
    tag: { label: "Students", icon: "cap" },
    icon: "cap",
    board: { reqs: ["Studying accounting", "Analytical skills"] },
    matchLabel: "Still studying",
    employmentType: { tbd: "Confirm employment type" },
    summary:
      "Support the accounting team and get hands-on experience, building your skills while you learn alongside industry experts.",
    doItems: [
      "Support the accounting team on day-to-day work",
      "Get hands-on experience with real accounting work",
      { tbd: "Confirm the intern tasks to list" },
    ],
    bring: ["Studying Accounting, Finance or a related field", "Strong analytical skills", "A passion for accounting"],
    get: ["Hands-on experience", "Skill-building", "Learning alongside industry experts", { tbd: "Confirm stipend and duration" }],
  },
];

export const HIRING_ORG = {
  name: "FixIT Consul-Tech",
  address: {
    street: "6625 Miami Lakes Dr, Suite 330",
    locality: "Miami Lakes",
    region: "FL",
    postalCode: "33014",
    country: "US",
  },
  addressLine: "6625 Miami Lakes Dr, Suite 330, Miami Lakes, FL 33014",
};

export const WORK = [
  { icon: "book", t: "Bookkeeping and the monthly close", p: "Categorize, reconcile and close client books on a set checklist each month." },
  { icon: "card", t: "Payables and receivables", p: "Keep bills paid and invoices collected for the businesses we serve." },
  { icon: "file", t: "Financial reporting", p: "Profit and loss, balance sheet and cash flow, prepared every month." },
  { icon: "receipt", t: "Tax preparation", p: "Returns, quarterly estimates and year-end filings, with every deadline tracked." },
  { icon: "trend", t: "CFO and advisory", p: "Forecasts, runway and board reporting built on books the team already trusts." },
  { icon: "cloud", t: "Accounting systems", p: "Daily work in QuickBooks, Xero and NetSuite, with payroll and expense tools connected." },
] as const;

export const READY = [
  { icon: "upload", t: "Your CV (PDF or Word)" },
  { icon: "clock", t: "Years of experience" },
  { icon: "tag", t: "Current and expected salary" },
] as const;

export const STEPS: { t: string; p: Line[] }[] = [
  { t: "Apply with your CV", p: ["Pick a role, add your experience and salary details, and upload your CV. It takes one short form."] },
  { t: "CV review", p: ["The team reviews every application against the role.", { tbd: "Confirm how long a review takes" }] },
  { t: "Interview", p: [{ tbd: "Confirm the interview stages and format" }] },
  { t: "Offer and first day", p: [{ tbd: "Confirm the offer and onboarding steps" }] },
];

/* Working hours shown on the office clocks: 9:00 to 18:00 local time, Monday to Friday. */
export const OFFICE_HOURS = { from: 9, to: 18, days: "weekdays" } as const;
export const HQ_NOTE = "Both open roles are based here.";

export const FAQ: { q: string; a: Line[] }[] = [
  {
    q: "Who can apply for the internship?",
    a: ["Students of accounting, finance or a related field who have strong analytical skills and a passion for accounting."],
  },
  {
    q: "What does the Accounts Executive role need?",
    a: ["At least one year of experience, article experience, and an ACCA, CA-Inter or ICMA qualification, plus strong software skills and attention to detail."],
  },
  {
    q: "What does the role pay?",
    a: [
      "The role offers a competitive salary and perks. The application asks for your current and expected salary.",
      { tbd: "Confirm whether to publish a salary range" },
    ],
  },
  { q: "Can I work remotely?", a: [{ tbd: "Confirm whether each role is on-site, hybrid or remote" }] },
  { q: "What if no role fits me right now?", a: [{ tbd: "Confirm whether FixIT accepts general applications, and where to send them" }] },
];

/* Application form placeholders */
export const APPLY_TBD = {
  sizeLimit: "Confirm the file size limit",
  hearBack: "Confirm how and when applicants hear back",
};

/* Plain text of a role for search engines: the real lines only, placeholders left out. */
export function roleDescription(r: Role): string {
  const real = (xs: Line[]) => xs.filter((x): x is string => typeof x === "string");
  return [
    r.summary,
    "What you’ll do: " + real(r.doItems).join("; ") + ".",
    "What you’ll bring: " + real(r.bring).join("; ") + ".",
    "What you’ll get: " + real(r.get).join("; ") + ".",
  ].join(" ");
}
