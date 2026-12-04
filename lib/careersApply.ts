/* Rules for the careers application, shared by the form (client) and /api/careers/apply (server),
   so both check exactly the same things and give the same plain-language messages. */

export const CV_EXTENSIONS = [".pdf", ".doc", ".docx"] as const;
export const CV_ACCEPT = CV_EXTENSIONS.join(",");
export const CV_MIME = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

/* PROVISIONAL technical cap until the client confirms a limit (the form shows a placeholder for
   it). Change it with NEXT_PUBLIC_CV_MAX_MB; it is read on both the client and the server. */
export const CV_MAX_BYTES = Math.round(Number(process.env.NEXT_PUBLIC_CV_MAX_MB || 10) * 1024 * 1024);

export const FIELDS = ["role", "name", "email", "phone", "years", "current", "expected", "cv"] as const;
export type Field = (typeof FIELDS)[number];
export type ApplyErrors = Partial<Record<Field, string>>;

export type ApplyInput = {
  role: string;
  name: string;
  email: string;
  phone: string;
  years: string;
  current: string;
  expected: string;
  cv: { name: string; size: number; type: string } | null;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const MSG = {
  role: "Choose the role you’re applying for.",
  name: "Enter your full name.",
  email: "Enter your email address, like name@example.com.",
  phone: "Enter a phone number we can reach you on.",
  years: "Enter your years of experience as a whole number from 0 to 60.",
  expected: "Enter your expected salary.",
  cvMissing: "Upload your CV as a PDF or Word file.",
  cvType: "Upload your CV as a PDF or Word file.",
  cvSize: "Your CV file is too large. Upload a smaller PDF or Word file.",
} as const;

export function cvExtOk(name: string) {
  const n = name.toLowerCase();
  return CV_EXTENSIONS.some((x) => n.endsWith(x));
}

/* Field order matters: the form focuses the first field that has an error. */
export function validateApplication(v: ApplyInput, roleIds: string[]): ApplyErrors {
  const e: ApplyErrors = {};
  if (!roleIds.includes(v.role)) e.role = MSG.role;
  if (!v.name.trim()) e.name = MSG.name;
  if (!EMAIL.test(v.email.trim())) e.email = MSG.email;
  if ((v.phone.match(/\d/g) || []).length < 7) e.phone = MSG.phone;
  const y = v.years.trim();
  if (!/^\d{1,2}$/.test(y) || Number(y) > 60) e.years = MSG.years;
  if (!v.expected.trim()) e.expected = MSG.expected;
  if (!v.cv || !v.cv.name) e.cv = MSG.cvMissing;
  // Some browsers report no type (or a generic one) for Word files; the server also checks the bytes.
  else if (!cvExtOk(v.cv.name) || (v.cv.type && v.cv.type !== "application/octet-stream" && !CV_MIME.includes(v.cv.type))) e.cv = MSG.cvType;
  else if (v.cv.size > CV_MAX_BYTES) e.cv = MSG.cvSize;
  else if (v.cv.size === 0) e.cv = MSG.cvMissing;
  return e;
}
