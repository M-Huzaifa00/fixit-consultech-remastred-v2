"use client";

import { useEffect, useRef, useState } from "react";
import { I, TST } from "../data";
import { Ico, Stars, css } from "../ui";

export function Testimonials() {
  const [t, setT] = useState(0);
  const [fade, setFade] = useState(false);
  const tRef = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  // Fade the card out (160ms), swap the quote, fade back in.
  const goT = (d: number, abs?: number) => {
    const n = TST.length;
    const next = abs != null ? abs : (tRef.current + d + n) % n;
    if (next === tRef.current) return;
    setFade(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      tRef.current = next;
      setT(next);
      setFade(false);
    }, 160);
  };

  const tq = TST[t];
  return (
    <section id="customers" className="fx-sec" aria-labelledby="fx-tst-h">
      <div className="fx-wrap">
        <div className="fx-sh fx-rv">
          <h2 id="fx-tst-h" className="fx-h2">What our clients say</h2>
        </div>
        <div className="fx-tst" aria-roledescription="carousel" aria-label="Customer testimonials">
          <div style={css("display: flex; flex-direction: column; gap: 20px; min-width: 0")}>
            <div
              className={"fx-card fx-tst-card " + (fade ? "is-f" : "")}
              aria-live="polite"
              aria-roledescription="slide"
              aria-label={`${t + 1} of ${TST.length}`}
            >
              <div style={css("display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap")}>
                <span className="fx-logo-w" style={css("color: #0D2138; font-size: 20px; height: 32px")}>
                  <span className="fx-logo-m" aria-hidden="true">{tq.m}</span>
                  {tq.co}
                </span>
                <span className="fx-chip fx-chip-ok" style={css("height: 30px; font-size: 13px; font-weight: 600")}>
                  <Ico d={I.check} className="fx-i fx-i-s" />
                  {tq.chip}
                </span>
              </div>
              <blockquote className="fx-q">
                <span className="fx-q-mark" aria-hidden="true" style={css("display: block")}>“</span>
                {tq.q}
              </blockquote>
              <div className="fx-person">
                <span className="fx-ini" aria-hidden="true">{tq.ini}</span>
                <div>
                  <div style={css("font-weight: 600; font-size: 16px; line-height: 24px")}>{tq.n}</div>
                  <div className="fx-small">{tq.r}, {tq.co}</div>
                </div>
              </div>
            </div>
            <div className="fx-ctrl">
              <button type="button" className="fx-cbtn" aria-label="Previous testimonial" onClick={() => goT(-1)}>
                <Ico d={I.arrow} style={css("transform: scaleX(-1)")} />
              </button>
              <button type="button" className="fx-cbtn" aria-label="Next testimonial" onClick={() => goT(1)}>
                <Ico d={I.arrow} />
              </button>
              <span className="fx-small" style={css("font-variant-numeric: tabular-nums")}>{t + 1} / {TST.length}</span>
              <div className="fx-dots">
                {TST.map((x, i) => (
                  <button
                    key={x.n}
                    type="button"
                    className={"fx-dotb " + (i === t ? "is-on" : "")}
                    aria-label={`Show testimonial ${i + 1}: ${x.n}`}
                    aria-current={i === t ? "true" : "false"}
                    onClick={() => goT(0, i)}
                  >
                    <span />
                  </button>
                ))}
              </div>
            </div>
          </div>
          <aside className="fx-tst-side">
            <div className="fx-rbadge">
              <Stars aria-hidden="true" />
              <span style={css("font: 700 56px/56px 'Inter Tight', Inter, sans-serif; letter-spacing: -0.03em")}>5.0</span>
              <span style={css("font-size: 15px; line-height: 22px; color: #C9D4E0")}>Average rating on Capterra &amp; GetApp</span>
            </div>
            <div className="fx-card" style={css("padding: 24px; display: flex; flex-direction: column; gap: 4px; box-shadow: none")}>
              <span style={css("font: 700 32px/38px 'Inter Tight', Inter, sans-serif; color: #0D2138")}>1000+</span>
              <span className="fx-small">businesses served since 2016</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
