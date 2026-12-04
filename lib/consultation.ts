/* The "Schedule a free consultation" form: options and rules shared by the dialog (client) and
   /api/consultation (server), so both check the same things with the same plain-language messages. */

export const SIZES = ["1–10 people", "11–50 people", "51–200 people", "201–500 people", "500+ people"] as const;
export const TURNOVERS = ["$100K–$500K", "$500K–$1M", "$1M–$5M", "$5M+"] as const;
export const SERVICES = [
  { t: "Bookkeeping & Reporting", p: "Clean books, closed monthly.", ico: "M5 4.5A1.5 1.5 0 016.5 3H19v15H6.5A1.5 1.5 0 005 19.5v-15zM5 19.5A1.5 1.5 0 006.5 21H19M9 7h6M9 11h6" },
  { t: "CFO & Advisory", p: "Forecasts, runway and board reporting.", ico: "M4 17l6-6 4 4 6-6M14 9h6v6" },
  { t: "Tax Preparation & Filing", p: "Every deadline tracked and filed.", ico: "M6 3h12v18l-3-2-3 2-3-2-3 2V3zM9 8h6M9 12h6M9 16h3" },
  { t: "Systems & Cloud Setup", p: "QuickBooks, Xero and NetSuite, connected.", ico: "M7 18a4 4 0 01-.9-7.9A6 6 0 0117.6 9 4.5 4.5 0 0117 18H7z" },
] as const;
export const SOFTWARE = ["QuickBooks", "Xero", "NetSuite", "Something else", "Not sure yet"] as const;
export const CONTACT = ["Email", "Phone"] as const;
export const MESSAGE_MAX = 500;

export type ConsultField = "name" | "email" | "company" | "size" | "turnover" | "services";
export type ConsultErrors = Partial<Record<ConsultField, string>>;

export const MSG: Record<ConsultField, string> = {
  name: "Enter your full name.",
  email: "Enter a work email, like you@company.com.",
  company: "Enter your company name.",
  size: "Choose your company size.",
  turnover: "Choose your annual turnover.",
  services: "Choose at least one service.",
};

export type ConsultInput = {
  name: string;
  email: string;
  phone: string;
  preferredContact: string;
  company: string;
  website: string;
  size: string;
  turnover: string;
  services: string[];
  software: string;
  message: string;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SERVICE_NAMES: readonly string[] = SERVICES.map((s) => s.t);

/* The fields each step asks for, in the order they appear (the dialog focuses the first error). */
export const STEP_FIELDS: ConsultField[][] = [["name", "email"], ["company", "size", "turnover"], ["services"]];

export function validateStep(step: number, v: ConsultInput): ConsultErrors {
  const e: ConsultErrors = {};
  if (step === 0) {
    if (!v.name.trim()) e.name = MSG.name;
    if (!EMAIL.test(v.email.trim())) e.email = MSG.email;
  } else if (step === 1) {
    if (!v.company.trim()) e.company = MSG.company;
    if (!(SIZES as readonly string[]).includes(v.size)) e.size = MSG.size;
    if (!(TURNOVERS as readonly string[]).includes(v.turnover)) e.turnover = MSG.turnover;
  } else if (step === 2) {
    if (!v.services.length || !v.services.every((s) => SERVICE_NAMES.includes(s))) e.services = MSG.services;
  }
  return e;
}

export function validateAll(v: ConsultInput): ConsultErrors {
  return { ...validateStep(0, v), ...validateStep(1, v), ...validateStep(2, v) };
}

/* Reads the dialog's form into the shape the API takes. */
export function readConsultForm(form: HTMLFormElement): ConsultInput {
  const fd = new FormData(form);
  const s = (k: string) => String(fd.get(k) ?? "");
  return {
    name: s("name"),
    email: s("email"),
    phone: s("phone"),
    preferredContact: s("preferredContact") || "Email",
    company: s("company"),
    website: s("website"),
    size: s("size"),
    turnover: s("turnover"),
    services: fd.getAll("services").map(String),
    software: s("software"),
    message: s("message").slice(0, MESSAGE_MAX),
  };
}
