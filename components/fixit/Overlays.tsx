"use client";

import Link from "next/link";
import { I, MEGA_IND, MEGA_SVC, P, PHONE, PHONE_HREF } from "./data";
import { Ico, css } from "./ui";

/* Shared by the homepage and the Careers page. Off the homepage, section links go back to "/#…";
   onRoles adds the Careers page's "See open roles" button. */
export function MobileDrawer({
  onClose,
  onForm,
  onPickInd,
  onHome = true,
  current,
  onRoles,
}: {
  onClose: () => void;
  onForm: () => void;
  onPickInd: (i: number) => void;
  onHome?: boolean;
  current?: "careers";
  onRoles?: () => void;
}) {
  const home = onHome ? "" : "/";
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
            <Link key={m.t} className="fx-dl" href={home + "#industries"} onClick={() => onPickInd(m.i)}>
              <span className="fx-mt-ic"><Ico d={m.ico} /></span>
              {m.t}
            </Link>
          ))}
        </div>
        <div className="fx-dg">
          <h3>Company</h3>
          <Link className="fx-dl" href={home + "#why"} onClick={onClose}>Why FixIT</Link>
          <Link className="fx-dl" href={home + "#customers"} onClick={onClose}>Customers</Link>
          <Link className="fx-dl" href={home + "#pricing"} onClick={onClose}>Pricing</Link>
          <Link className="fx-dl" href={home + "#resources"} onClick={onClose}>Resources</Link>
          <Link className="fx-dl" href="/careers" onClick={onClose} aria-current={current === "careers" ? "page" : undefined}>Careers</Link>
          <a className="fx-dl" href="#signin" onClick={onClose}>Sign in</a>
        </div>
        {onRoles && (
          <a href="#roles" className="fx-btn fx-btn-p" style={css("width: 100%; height: 52px")} onClick={onRoles}>
            See open roles
          </a>
        )}
        <button type="button" className={"fx-btn " + (onRoles ? "fx-btn-g" : "fx-btn-p")} style={css("width: 100%; height: 52px")} onClick={onForm}>
          Schedule a call
        </button>
        <a href={PHONE_HREF} className="fx-btn fx-btn-g" style={css("width: 100%; height: 52px")}>
          Call {PHONE}
        </a>
      </div>
    </div>
  );
}
