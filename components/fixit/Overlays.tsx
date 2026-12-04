"use client";

import Link from "next/link";
import { useState, type FormEvent, type KeyboardEvent, type MouseEvent } from "react";
import { submitConsultation } from "@/lib/consultation";
import { I, MEGA_IND, MEGA_SVC, P, PHONE, PHONE_HREF } from "./data";
import { Arrow, Ico, css } from "./ui";

export function ContactModal({
  sent,
  prefill,
  onClose,
  onBgClose,
  onSubmit,
}: {
  sent: boolean;
  prefill: string;
  onClose: () => void;
  onBgClose: () => void;
  onSubmit: () => void;
}) {
  const [sending, setSending] = useState(false);
  const [sendErr, setSendErr] = useState(false);
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setSendErr(false);
    const ok = await submitConsultation(e.currentTarget, "/");
    setSending(false);
    if (ok) onSubmit();
    else setSendErr(true);
  };
  const bgClose = (e: MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onBgClose();
  };
  const modalKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") {
      onClose();
      return;
    }
    if (e.key !== "Tab") return;
    const box = e.currentTarget.querySelector(".fx-modal");
    if (!box) return;
    const f = box.querySelectorAll<HTMLElement>("button, a[href], input, select, textarea");
    if (!f.length) return;
    const first = f[0];
    const last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return (
    <div className="fx-modal-bg" onClick={bgClose} onKeyDown={modalKey}>
      <div className="fx-modal" role="dialog" aria-modal="true" aria-labelledby="fx-m-h">
        <button type="button" className="fx-x" aria-label="Close" onClick={onClose}>
          <Ico d={I.close} />
        </button>
        {!sent && (
          <>
            <div style={css("display: flex; flex-direction: column; gap: 6px; padding-right: 48px")}>
              <h2 id="fx-m-h" style={css("font: 700 28px/34px 'Inter Tight', Inter, sans-serif; letter-spacing: -0.02em; color: #0D2138")}>
                Schedule a free consultation
              </h2>
              <p style={css("font-size: 15px; line-height: 23px; color: #475467; margin: 0")}>
                Tell us a little about your business and we’ll set up a time.
              </p>
            </div>
            <form className="fx-fg" onSubmit={submit} aria-busy={sending}>
              <div className="fx-f">
                <label className="fx-lbl" htmlFor="fx-f-name">Name</label>
                <input id="fx-f-name" className="fx-input" name="name" autoComplete="name" required />
              </div>
              <div className="fx-f">
                <label className="fx-lbl" htmlFor="fx-f-co">Company</label>
                <input id="fx-f-co" className="fx-input" name="company" autoComplete="organization" required />
              </div>
              <div className="fx-f">
                <label className="fx-lbl" htmlFor="fx-f-size">Company size</label>
                <select id="fx-f-size" className="fx-input" name="size" required defaultValue="">
                  <option value="">Select…</option>
                  <option>1–10 people</option>
                  <option>11–50 people</option>
                  <option>51–200 people</option>
                  <option>201–500 people</option>
                  <option>500+ people</option>
                </select>
              </div>
              <div className="fx-f">
                <label className="fx-lbl" htmlFor="fx-f-turn">Annual turnover</label>
                <select id="fx-f-turn" className="fx-input" name="turnover" required defaultValue="">
                  <option value="">Select…</option>
                  <option>$100K–$500K</option>
                  <option>$500K–$1M</option>
                  <option>$1M–$5M</option>
                  <option>$5M+</option>
                </select>
              </div>
              <div className="fx-f">
                <label className="fx-lbl" htmlFor="fx-f-phone">
                  Phone <span style={css("color: #475467; font-weight: 400")}>(optional)</span>
                </label>
                <input id="fx-f-phone" className="fx-input" type="tel" name="phone" autoComplete="tel" />
              </div>
              <div className="fx-f">
                <label className="fx-lbl" htmlFor="fx-f-email">Work email</label>
                <input id="fx-f-email" className="fx-input" type="email" name="email" autoComplete="email" required defaultValue={prefill} />
              </div>
              <div className="fx-f fx-f-w">
                <label className="fx-lbl" htmlFor="fx-f-web">
                  Website <span style={css("color: #475467; font-weight: 400")}>(optional)</span>
                </label>
                <input id="fx-f-web" className="fx-input" type="url" name="website" autoComplete="url" placeholder="https://" />
              </div>
              {sendErr && (
                <p className="fx-f-w" role="alert" style={css("font-size: 14px; line-height: 20px; color: #B42318; margin: 0")}>
                  We couldn’t send that just now. Please try again or call <a href={PHONE_HREF}>{PHONE}</a>.
                </p>
              )}
              <div className="fx-f-w" style={css("display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; margin-top: 4px")}>
                <span style={css("font-size: 13px; line-height: 19px; color: #475467")}>
                  Or call <a href={PHONE_HREF}>{PHONE}</a>
                </span>
                <button type="submit" className="fx-btn fx-btn-p" disabled={sending}>
                  Request consultation
                  <Arrow />
                </button>
              </div>
            </form>
          </>
        )}
        {sent && (
          <div style={css("display: flex; flex-direction: column; align-items: flex-start; gap: 14px; padding: 8px 0")}>
            <span style={css("width: 56px; height: 56px; border-radius: 999px; background: #E7F6F1; color: #117A5F; display: flex; align-items: center; justify-content: center")}>
              <Ico d={I.check} style={css("width: 28px; height: 28px; stroke-width: 2.4")} />
            </span>
            <h2 id="fx-m-h" style={css("font: 700 28px/34px 'Inter Tight', Inter, sans-serif; color: #0D2138")}>
              Consultation requested
            </h2>
            <p style={css("font-size: 16px; line-height: 26px; color: #475467; margin: 0")}>
              We’ll email you to book a time that suits you. You can also call <a href={PHONE_HREF}>{PHONE}</a>.
            </p>
            <button type="button" className="fx-btn fx-btn-g" onClick={onClose}>
              Back to the site
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function MobileDrawer({
  onClose,
  onForm,
  onPickInd,
}: {
  onClose: () => void;
  onForm: () => void;
  onPickInd: (i: number) => void;
}) {
  return (
    <div
      className="fx-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
    >
      <div className="fx-drawer-h">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={P.logo} alt="FixIT Consul-Tech" style={css("height: 30px; width: auto")} />
        <button type="button" className="fx-x" style={css("position: static")} aria-label="Close menu" onClick={onClose}>
          <Ico d={I.close} />
        </button>
      </div>
      <div className="fx-drawer-b">
        <div className="fx-dg">
          <h3>Services</h3>
          {MEGA_SVC.map((m) => (
            <Link key={m.t} className="fx-dl" href={m.href} onClick={onClose}>
              <span className="fx-mt-ic"><Ico d={m.ico} /></span>
              {m.t}
            </Link>
          ))}
        </div>
        <div className="fx-dg">
          <h3>Industries</h3>
          {MEGA_IND.map((m) => (
            <a key={m.t} className="fx-dl" href="#industries" onClick={() => onPickInd(m.i)}>
              <span className="fx-mt-ic"><Ico d={m.ico} /></span>
              {m.t}
            </a>
          ))}
        </div>
        <div className="fx-dg">
          <h3>Company</h3>
          <a className="fx-dl" href="#why" onClick={onClose}>Why FixIT</a>
          <a className="fx-dl" href="#customers" onClick={onClose}>Customers</a>
          <a className="fx-dl" href="#pricing" onClick={onClose}>Pricing</a>
          <a className="fx-dl" href="#resources" onClick={onClose}>Resources</a>
          <a className="fx-dl" href="#signin" onClick={onClose}>Sign in</a>
        </div>
        <button type="button" className="fx-btn fx-btn-p" style={css("width: 100%; height: 52px")} onClick={onForm}>
          Schedule a call
        </button>
        <a href={PHONE_HREF} className="fx-btn fx-btn-g" style={css("width: 100%; height: 52px")}>
          Call {PHONE}
        </a>
      </div>
    </div>
  );
}
