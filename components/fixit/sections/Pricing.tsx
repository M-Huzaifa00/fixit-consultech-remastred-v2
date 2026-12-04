"use client";

import { useState } from "react";
import { I, PLANS, SPENDS } from "../data";
import { Arrow, Ico, css, useFx } from "../ui";

export function Pricing() {
  const { openForm } = useFx();
  const [spend, setSpend] = useState(2);
  const plan = PLANS[spend <= 1 ? 0 : spend <= 3 ? 1 : spend === 4 ? 2 : 3];
  const spendLbl = SPENDS[spend];

  return (
    <section id="pricing" className="fx-sec fx-grey" aria-labelledby="fx-pr-h">
      <div className="fx-wrap fx-price-g">
        <div className="fx-rv" style={css("display: flex; flex-direction: column; gap: 16px; align-items: flex-start")}>
          <h2 id="fx-pr-h" className="fx-h2">Find your plan in ten seconds.</h2>
          <p className="fx-lead">Pricing follows the size of your books, not the number of questions you ask. Move the slider for a starting point.</p>
          <a className="fx-more" href="https://fixitconsultech.com/pricing" target="_blank" rel="noopener">See full pricing</a>
        </div>
        <div className="fx-card fx-est fx-rv" style={css("--d: 1")}>
          <div>
            <div className="fx-est-v">
              <label htmlFor="fx-spend" className="fx-lbl">Monthly business expenses</label>
              <span style={css("font: 700 24px/30px 'Inter Tight', Inter, sans-serif; color: #0D2138")}>{spendLbl}</span>
            </div>
            <input
              id="fx-spend"
              className="fx-range"
              type="range"
              min={0}
              max={5}
              step={1}
              value={spend}
              onChange={(e) => setSpend(Number(e.target.value))}
              aria-valuetext={spendLbl}
            />
            <div className="fx-ticks"><span>Under $25K</span><span>$150K</span><span>$500K+</span></div>
          </div>
          <div className="fx-plan" aria-live="polite">
            <div style={css("display: flex; flex-direction: column; gap: 6px")}>
              <span className="fx-cap" style={css("color: #1B5F99; font-weight: 600")}>Recommended</span>
              <span className="fx-plan-n">{plan.n}</span>
              <span style={css("font: 600 18px/24px Inter, sans-serif; color: #101828")}>
                {plan.p}
                <span className="fx-small"> / month</span>
              </span>
              <span className="fx-small">{plan.d}</span>
            </div>
            <ul>
              {plan.li.map((b) => (
                <li key={b}>
                  <Ico d={I.check} className="fx-i fx-i-s" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div style={css("display: flex; gap: 12px; flex-wrap: wrap")}>
            <button type="button" className="fx-btn fx-btn-p fx-mag" onClick={() => openForm("")}>
              Schedule a free consultation
              <Arrow />
            </button>
            <a className="fx-btn fx-btn-g" href="https://fixitconsultech.com/pricing" target="_blank" rel="noopener">See plan details</a>
          </div>
        </div>
      </div>
    </section>
  );
}
