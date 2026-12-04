"use client";

import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import { APPLY_TBD, ROLES } from "@/content/careers";
import { CV_ACCEPT, validateApplication, type ApplyErrors, type Field } from "@/lib/careersApply";
import { dialogKeyDown } from "@/lib/dialog";
import { I, PHONE, PHONE_HREF } from "../fixit/data";
import { Ico } from "../fixit/ui";

const ORDER: Field[] = ["role", "name", "email", "phone", "years", "current", "expected", "cv"];
const fid = (k: Field) => "cr-f-" + k;
const eid = (k: Field) => "cr-e-" + k;
const SV_ARROW = "sv-i sv-i-s sv-arr";

/* Application dialog. Opens with a role preselected; every field has a visible label and an
   inline error under it; focus goes to the first field with a problem. Posts multipart to
   /api/careers/apply, which checks everything again. */
export function ApplyModal({ roleIndex, onClose }: { roleIndex: number; onClose: () => void }) {
  const [role, setRole] = useState(roleIndex);
  const [errors, setErrors] = useState<ApplyErrors>({});
  const [sending, setSending] = useState(false);
  const [failure, setFailure] = useState<null | "network" | "busy">(null);
  const [sent, setSent] = useState(false);
  const [cvName, setCvName] = useState("");
  const sentRef = useRef<HTMLHeadingElement>(null);
  const r = ROLES[role] ?? ROLES[0];

  useEffect(() => {
    document.getElementById(fid("name"))?.focus();
  }, []);
  useEffect(() => {
    if (sent) sentRef.current?.focus();
  }, [sent]);

  const showErrors = (errs: ApplyErrors) => {
    setErrors(errs);
    const first = ORDER.find((k) => errs[k]);
    if (first) requestAnimationFrame(() => document.getElementById(fid(first))?.focus());
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    setFailure(null);
    const fd = new FormData(e.currentTarget);
    const str = (k: string) => String(fd.get(k) ?? "");
    const file = fd.get("cv");
    const cv = file instanceof File && file.name ? { name: file.name, size: file.size, type: file.type } : null;
    const errs = validateApplication(
      { role: str("role"), name: str("name"), email: str("email"), phone: str("phone"), years: str("years"), current: str("current"), expected: str("expected"), cv },
      ROLES.map((x) => x.id)
    );
    if (Object.keys(errs).length) return showErrors(errs);

    setErrors({});
    setSending(true);
    try {
      const res = await fetch("/api/careers/apply", { method: "POST", body: fd });
      if (res.ok) return setSent(true);
      const body = (await res.json().catch(() => ({}))) as { fields?: ApplyErrors };
      if (res.status === 422 && body.fields) return showErrors(body.fields);
      setFailure(res.status === 429 ? "busy" : "network");
    } catch {
      setFailure("network");
    } finally {
      setSending(false);
    }
  };

  const clearError = (e: FormEvent<HTMLFormElement>) => {
    const k = (e.target as HTMLInputElement).name as Field;
    if (errors[k]) setErrors(({ [k]: _drop, ...rest }) => rest);
  };

  const field = (k: Field) => ({
    id: fid(k),
    name: k,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? eid(k) : undefined,
  });
  const err = (k: Field) =>
    errors[k] ? (
      <p className="sv-err" id={eid(k)}>
        {errors[k]}
      </p>
    ) : null;

  const bgClose = (e: MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="sv-modal-bg" onClick={bgClose} onKeyDown={(e) => dialogKeyDown(e, ".sv-modal", onClose)}>
      <div className="sv-modal" role="dialog" aria-modal="true" aria-labelledby="cr-m-h">
        <button type="button" className="sv-x" aria-label="Close" onClick={onClose}>
          <Ico d={I.close} className="sv-i" />
        </button>

        {!sent ? (
          <>
            <div style={{ paddingRight: 48 }}>
              <h2 id="cr-m-h" className="cr-m-h">Apply to FixIT</h2>
              <p className="cr-m-sub">
                Applying for {r.title}, {r.location}.
              </p>
            </div>
            <form className="sv-fg" noValidate onSubmit={submit} onInput={clearError} aria-busy={sending}>
              <div className="sv-f sv-fw">
                <label className="sv-lbl" htmlFor={fid("role")}>Role</label>
                <select {...field("role")} className="sv-in" value={r.id} required onChange={(e) => setRole(Math.max(0, ROLES.findIndex((x) => x.id === e.target.value)))}>
                  {ROLES.map((x) => (
                    <option key={x.id} value={x.id}>
                      {x.title}
                    </option>
                  ))}
                </select>
                {err("role")}
              </div>
              <div className="sv-f">
                <label className="sv-lbl" htmlFor={fid("name")}>Full name</label>
                <input {...field("name")} className="sv-in" autoComplete="name" required />
                {err("name")}
              </div>
              <div className="sv-f">
                <label className="sv-lbl" htmlFor={fid("email")}>Email</label>
                <input {...field("email")} className="sv-in" type="email" autoComplete="email" required />
                {err("email")}
              </div>
              <div className="sv-f">
                <label className="sv-lbl" htmlFor={fid("phone")}>Phone</label>
                <input {...field("phone")} className="sv-in" type="tel" autoComplete="tel" required />
                {err("phone")}
              </div>
              <div className="sv-f">
                <label className="sv-lbl" htmlFor={fid("years")}>Years of experience</label>
                <input {...field("years")} className="sv-in" type="number" min={0} max={60} step={1} inputMode="numeric" required />
                {err("years")}
              </div>
              <div className="sv-f">
                <label className="sv-lbl" htmlFor={fid("current")}>
                  Current salary <span className="cr-opt">(optional)</span>
                </label>
                <input {...field("current")} className="sv-in" autoComplete="off" />
                {err("current")}
              </div>
              <div className="sv-f">
                <label className="sv-lbl" htmlFor={fid("expected")}>Expected salary</label>
                <input {...field("expected")} className="sv-in" autoComplete="off" required />
                {err("expected")}
              </div>
              <div className="sv-f sv-fw">
                <span className="sv-lbl" id="cr-f-cv-l">Your CV</span>
                <label className={"cr-file " + (errors.cv ? "is-bad" : "")}>
                  <Ico d="M12 16V4M7 9l5-5 5 5M4 20h16" className="sv-i" />
                  <span>{cvName || "Choose a file, or drop it here"}</span>
                  <input
                    {...field("cv")}
                    type="file"
                    accept={CV_ACCEPT}
                    required
                    aria-labelledby="cr-f-cv-l"
                    aria-describedby={"cr-f-cv-h" + (errors.cv ? " " + eid("cv") : "")}
                    onChange={(e) => setCvName(e.target.files?.[0]?.name ?? "")}
                  />
                </label>
                <span className="cr-hint" id="cr-f-cv-h">
                  PDF or Word. <span className="sv-tbd">{APPLY_TBD.sizeLimit}</span>
                </span>
                {err("cv")}
              </div>
              {/* Spam trap: people never see or reach this field; bots that fill it are dropped. */}
              <div className="cr-hp" aria-hidden="true">
                <label htmlFor="cr-f-website">Website</label>
                <input id="cr-f-website" name="website" tabIndex={-1} autoComplete="off" />
              </div>
              {failure && (
                <p className="sv-err sv-fw" role="alert">
                  {failure === "busy"
                    ? "You’ve sent several applications in a short time. Please wait a few minutes and try again."
                    : <>We couldn’t send your application just now. Please try again, or call <a href={PHONE_HREF}>{PHONE}</a>.</>}
                </p>
              )}
              {Object.keys(errors).length > 0 && (
                <p className="cr-sr" role="alert">
                  {Object.keys(errors).length === 1 ? "One field needs attention." : Object.keys(errors).length + " fields need attention."}
                </p>
              )}
              <div className="sv-fw" style={{ display: "flex", justifyContent: "flex-end" }}>
                <button type="submit" className="sv-btn sv-btn-p" disabled={sending}>
                  {sending ? "Sending…" : "Send application"}
                  <Ico d={I.arrow} className={SV_ARROW} />
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="cr-sent">
            <span className="cr-sent-i" aria-hidden="true">
              <Ico d={I.check} className="sv-i" />
            </span>
            <h2 id="cr-m-h" className="cr-m-h" tabIndex={-1} ref={sentRef}>
              Application sent
            </h2>
            <p className="cr-m-sub">
              We’ve received your application for {r.title}. <span className="sv-tbd">{APPLY_TBD.hearBack}</span>
            </p>
            <button type="button" className="sv-btn sv-btn-g" onClick={onClose}>
              Back to careers
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
