"use client";

import Link from "next/link";
import { MEGA_IND, MEGA_SVC } from "./data";
import { Ico, css } from "./ui";

export type MegaKey = null | "svc" | "ind";

/* The Services and Industries mega menus. Shared by the homepage header and the service-page
   header, so both show the same menus. `onHome` decides whether section links stay on this page
   ("#industries") or go back to the homepage ("/#industries"). */
export function MegaMenus({
  menu,
  onHome,
  currentHref,
  onOpen,
  onClose,
  onPickInd,
}: {
  menu: MegaKey;
  onHome: boolean;
  currentHref?: string;
  onOpen: (m: "svc" | "ind") => void;
  onClose: () => void;
  onPickInd: (i: number) => void;
}) {
  const home = onHome ? "" : "/";
  const svcCls = menu === "svc" ? "is-o" : "";
  const indCls = menu === "ind" ? "is-o" : "";
  const pick = (i: number) => {
    onClose();
    onPickInd(i);
  };

  return (
    <>
      <div id="fx-mega-svc" className={"fx-mega " + svcCls} onMouseEnter={() => onOpen("svc")}>
        <div className="fx-mega-g">
          {MEGA_SVC.map((m) => (
            <Link
              key={m.t}
              className="fx-mt"
              href={m.href}
              aria-current={m.href === currentHref ? "page" : undefined}
              onClick={onClose}
            >
              <span className="fx-mt-ic"><Ico d={m.ico} /></span>
              <span>
                <span className="fx-mt-t">{m.t}</span>
                <span className="fx-mt-d">{m.d}</span>
              </span>
            </Link>
          ))}
        </div>
        <div className="fx-mega-side">
          <span className="fx-chip fx-chip-ok" style={css("align-self: flex-start")}>
            <span className="fx-dot" />
            Live portal
          </span>
          <p style={css("font: 600 18px/24px 'Inter Tight', Inter, sans-serif; color: #FFFFFF")}>See the monthly close, step by step.</p>
          <p>How a month of work looks inside FixIT.</p>
          <Link className="fx-more" href={home + "#how"} onClick={onClose} style={css("color: #8FC1EA")}>See how it works</Link>
        </div>
      </div>

      <div id="fx-mega-ind" className={"fx-mega " + indCls} onMouseEnter={() => onOpen("ind")}>
        <div className="fx-mega-g">
          {MEGA_IND.map((m) => (
            <Link key={m.t} className="fx-mt" href={home + "#industries"} onClick={() => pick(m.i)}>
              <span className="fx-mt-ic"><Ico d={m.ico} /></span>
              <span>
                <span className="fx-mt-t">{m.t}</span>
                <span className="fx-mt-d">{m.d}</span>
              </span>
            </Link>
          ))}
        </div>
        <div className="fx-mega-side">
          <p style={css("font: 600 18px/24px 'Inter Tight', Inter, sans-serif; color: #FFFFFF")}>CPA firm? White-label your monthly bookkeeping.</p>
          <p>Your brand on the deliverables, our team on the close.</p>
          <Link className="fx-more" href={home + "#industries"} onClick={() => pick(1)} style={css("color: #8FC1EA")}>
            For CPA firms
          </Link>
        </div>
      </div>
    </>
  );
}
