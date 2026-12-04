"use client";

import { I, P, PHONE, PHONE_HREF } from "../data";
import { Arrow, Ico, css, useFx } from "../ui";

/* eslint-disable @next/next/no-img-element */
export function Cta() {
  const { openForm } = useFx();
  const av = css("width: 44px; height: 44px; border-color: #174A80");
  return (
    <section id="contact" className="fx-cta-s" aria-labelledby="fx-cta-h">
      <div className="fx-wrap">
        <div className="fx-cta fx-rv">
          <div style={css("position: relative; display: flex; flex-direction: column; gap: 20px; align-items: flex-start")}>
            <div className="fx-avs">
              <img src={P.asad} alt="" width={44} height={44} loading="lazy" decoding="async" style={av} />
              <img src={P.azfar} alt="" width={44} height={44} loading="lazy" decoding="async" style={av} />
              <img src={P.waqas} alt="" width={44} height={44} loading="lazy" decoding="async" style={av} />
              <img src={P.saad} alt="" width={44} height={44} loading="lazy" decoding="async" style={av} />
            </div>
            <h2 id="fx-cta-h">
              Meet your finance team.
              <br />
              Then watch it work.
            </h2>
            <p className="fx-cta-p">
              A free consultation with the people who’d run your books. We’ll look at where you are, what you use and what you need next.
            </p>
            <div style={css("display: flex; gap: 16px; align-items: center; flex-wrap: wrap")}>
              <button type="button" className="fx-btn fx-btn-w fx-mag" onClick={() => openForm("")}>
                Schedule a free consultation
                <Arrow />
              </button>
              <a className="fx-phone" href={PHONE_HREF}>
                <Ico d={I.phone} className="fx-i fx-i-s" />
                {PHONE}
              </a>
            </div>
          </div>
          <form
            className="fx-cta-f"
            onSubmit={(e) => {
              e.preventDefault();
              const inp = e.currentTarget.querySelector("input");
              openForm(inp ? inp.value : "");
            }}
          >
            <label className="fx-lbl" htmlFor="fx-cta-email">Work email</label>
            <div className="fx-in-row">
              <input id="fx-cta-email" className="fx-input" type="email" name="email" autoComplete="email" placeholder="you@company.com" required />
              <button type="submit" className="fx-btn fx-btn-p">Get my free consultation</button>
            </div>
            <p style={css("font-size: 13px; line-height: 19px; color: #C9D4E0")}>We’ll ask a few quick questions next. No spam, ever.</p>
          </form>
        </div>
      </div>
    </section>
  );
}
