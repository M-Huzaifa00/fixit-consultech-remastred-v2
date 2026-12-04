"use client";

import { LOGOS } from "../data";
import { Stars } from "../ui";

/* The stats count up the first time they are half in view. The engine writes the numbers into
   the text nodes; the markup always holds the real final values (shown with reduced motion,
   before JS runs, and after the count). */
export function Proof() {
  return (
    <section className="fx-proof" aria-label="Customers and proof">
      <div className="fx-wrap">
        <p className="fx-proof-l">Finance teams that run on FixIT</p>
        <div className="fx-mq" data-loop-zone>
          <div className="fx-mq-t">
            <ul className="fx-mq-set" aria-label="Client logos">
              {LOGOS.map((lg) => (
                <li key={lg.n} className="fx-logo-w">
                  <span className="fx-logo-m" aria-hidden="true">{lg.m}</span>
                  {lg.n}
                </li>
              ))}
            </ul>
            <ul className="fx-mq-set" aria-hidden="true">
              {LOGOS.map((lg) => (
                <li key={lg.n} className="fx-logo-w">
                  <span className="fx-logo-m">{lg.m}</span>
                  {lg.n}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="fx-stats" data-countup-group>
          <div className="fx-stat">
            <span className="fx-stat-n" data-countup="1000" data-suffix="+">{"1000+"}</span>
            <span className="fx-stat-l">businesses served</span>
          </div>
          <div className="fx-stat">
            <span className="fx-stat-n" data-countup="250" data-suffix="+">{"250+"}</span>
            <span className="fx-stat-l">finance experts</span>
          </div>
          <div className="fx-stat">
            <span className="fx-stat-n">2016</span>
            <span className="fx-stat-l">operating since</span>
          </div>
          <div className="fx-stat">
            <span className="fx-stat-n" style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
              5.0
              <Stars size={18} aria-hidden="true" />
            </span>
            <span className="fx-stat-l">on Capterra &amp; GetApp</span>
          </div>
        </div>
      </div>
    </section>
  );
}
