"use client";

import Image from "next/image";
import { useMotionPaused } from "@/lib/motion";
import { HEADLINE, I, P } from "../data";
import { Arrow, Ico, Stars, css, useFx } from "../ui";

/* eslint-disable @next/next/no-img-element */
export function Hero() {
  const { openForm } = useFx();
  const { paused: still, togglePaused: toggleStill } = useMotionPaused();
  return (
    <section className="fx-hero" aria-labelledby="fx-h1">
      <div className="fx-wrap fx-hero-g">
        <div className="fx-hero-c">
          <a className="fx-pill" href="#customers">
            <Stars aria-hidden="true" />
            5.0 on Capterra &amp; GetApp
          </a>
          <h1 id="fx-h1" className="fx-display">
            {HEADLINE.map((l) => (
              <span key={l} className="fx-ln">
                <span>{l}</span>
              </span>
            ))}
          </h1>
          <p className="fx-hero-sub">
            Bookkeeping, tax and CFO services for 1000+ businesses across the U.S. and North America, run by a dedicated team you can watch at work.
          </p>
          <div className="fx-btns">
            <button
              type="button"
              className="fx-btn fx-btn-p fx-mag"
              style={css("height: 52px; padding: 0 22px; font-size: 16px")}
              onClick={() => openForm("")}
            >
              Schedule a free consultation
              <Arrow />
            </button>
            <a className="fx-btn fx-btn-g fx-mag" style={css("height: 52px; padding: 0 20px 0 14px; font-size: 16px")} href="#how">
              <span className="fx-play" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M6 4l14 8-14 8z" /></svg>
              </span>
              Watch how we work
            </a>
          </div>
          <div className="fx-hero-trust">
            <div className="fx-avs">
              <img src={P.asad} alt="" width={36} height={36} />
              <img src={P.azfar} alt="" width={36} height={36} />
              <img src={P.waqas} alt="" width={36} height={36} />
              <img src={P.saad} alt="" width={36} height={36} />
            </div>
            <p className="fx-small" style={css("color: #344054")}>
              <strong style={css("color: #101828; font-weight: 600")}>250+ finance experts</strong> across four offices
            </p>
          </div>
        </div>

        {/* data-loop-zone: every loop in here pauses while the hero is offscreen. */}
        <figure className="fx-hero-v" data-loop-zone>
          <div className="fx-orb" aria-hidden="true" />
          {/* The rings are split into separate HTML layers. Each glow filter sits inside a layer whose
              content never changes, so it is rasterised once; the compositor only rotates or fades it. */}
          <div className="fx-neon" aria-hidden="true">
            <div className="fx-halo" />
            <svg viewBox="0 0 620 620" style={css("position: relative")}>
              <defs>
                <radialGradient id="fxDisc" cx="50%" cy="40%" r="60%">
                  <stop offset="0" stopColor="#1F64A6" stopOpacity="0.55" />
                  <stop offset="0.7" stopColor="#174A80" stopOpacity="0.35" />
                  <stop offset="1" stopColor="#0D2138" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="310" cy="310" r="250" fill="url(#fxDisc)" />
              <circle cx="310" cy="310" r="250" fill="none" stroke="#8FC1EA" strokeOpacity="0.35" strokeWidth="1.5" />
              <circle cx="310" cy="310" r="292" fill="none" stroke="#8FC1EA" strokeOpacity="0.18" strokeWidth="1" />
            </svg>
            <div className="fx-hl fx-hl-breathe">
              <svg viewBox="0 0 620 620">
                <circle className="fx-glow-ring" cx="310" cy="310" r="250" fill="none" stroke="#8FC1EA" strokeWidth="2" />
              </svg>
            </div>
            <div className="fx-hl fx-hl-arc">
              <svg viewBox="0 0 620 620">
                <defs>
                  <linearGradient id="fxArc" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#2174BA" stopOpacity="0" />
                    <stop offset="0.6" stopColor="#8FC1EA" />
                    <stop offset="1" stopColor="#2174BA" />
                  </linearGradient>
                </defs>
                <circle className="fx-arc-glow" cx="310" cy="310" r="250" fill="none" stroke="url(#fxArc)" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="300 1271" />
              </svg>
            </div>
            <div className="fx-hl fx-hl-slow">
              <svg viewBox="0 0 620 620">
                <circle cx="310" cy="18" r="11" fill="#8FC1EA" opacity="0.2" />
                <circle cx="310" cy="18" r="4.5" fill="#8FC1EA" />
              </svg>
            </div>
            <div className="fx-hl fx-hl-slow2">
              <svg viewBox="0 0 620 620">
                <circle cx="560" cy="310" r="3.5" fill="#8FC1EA" />
              </svg>
            </div>
          </div>
          <div className="fx-portrait">
            <Image src={P.asad} alt="Asad Khan, CEO and Founder of FixIT Consul-Tech" fill sizes="(max-width: 640px) 300px, 380px" preload />
          </div>
          <div className="fx-nametag">
            <span className="fx-dot" />
            <span>
              <strong>Asad Khan</strong>, CEO &amp; Founder
            </span>
          </div>

          <div className="fx-par fx-fc1" style={css("--k: 22")}>
            <div className="fx-float">
              <div className="fx-uc">
                <div className="fx-uc-h">
                  <span className="fx-uc-ic" style={css("background: #EAF3FA; color: #2174BA")}>
                    <Ico d={I.cal} className="fx-i fx-i-s" />
                  </span>
                  <span>
                    <span className="fx-uc-t">March close</span>
                    <span className="fx-uc-s">94% complete, on track</span>
                  </span>
                </div>
                <div className="fx-bar"><span style={css("width: 94%")} /></div>
                <div style={css("display: flex; justify-content: space-between; font-size: 11px; line-height: 14px; color: #475467")}>
                  <span>Reconcile ✓</span>
                  <span style={css("color: #1B5F99; font-weight: 600")}>CPA review</span>
                  <span>Reports</span>
                </div>
              </div>
            </div>
          </div>

          <div className="fx-par fx-fc2" style={css("--k: -28")}>
            <div className="fx-float">
              <div className="fx-uc" style={css("width: 232px")}>
                <div className="fx-uc-h">
                  <span className="fx-uc-ic" style={css("background: #159875; color: #FFFFFF; border-radius: 999px")}>
                    <Ico d={I.check} className="fx-i fx-i-s" style={css("stroke-width: 2.6")} />
                  </span>
                  <span>
                    <span className="fx-uc-t" style={css("font-size: 18px; font-family: 'Inter Tight', Inter, sans-serif")}>1,284</span>
                    <span className="fx-uc-s">transactions reconciled</span>
                  </span>
                </div>
                <div style={css("display: flex; justify-content: space-between; align-items: center; font-size: 12px; line-height: 16px; color: #475467; padding-top: 8px; border-top: 1px solid #EEF1F4")}>
                  <span>Difference</span>
                  <span style={css("font-weight: 600; color: #117A5F")}>$0.00</span>
                </div>
              </div>
            </div>
          </div>

          <div className="fx-par fx-fc3" style={css("--k: 16")}>
            <div className="fx-float">
              <div className="fx-uc" style={css("width: 252px; gap: 8px")}>
                <div style={css("display: flex; justify-content: space-between; align-items: flex-start; gap: 12px")}>
                  <span>
                    <span className="fx-uc-s">Cash runway</span>
                    <span style={css("display: block; font: 700 22px/28px 'Inter Tight', Inter, sans-serif; letter-spacing: -0.02em; color: #0D2138; font-variant-numeric: tabular-nums")}>
                      20.6 months
                    </span>
                  </span>
                  <span className="fx-chip fx-chip-ok" style={css("height: 22px; font-weight: 600; gap: 4px")}>
                    <Ico d="M12 19V5M6 11l6-6 6 6" style={css("width: 12px; height: 12px; stroke-width: 2.6")} />
                    12.4%
                  </span>
                </div>
                <svg className="fx-runway" viewBox="0 0 220 56" aria-hidden="true" style={css("display: block; width: 100%; height: 56px; overflow: visible")}>
                  <line x1="0" y1="55.5" x2="220" y2="55.5" stroke="#E4E7EC" />
                  <line x1="0" y1="30" x2="220" y2="30" stroke="#EEF1F4" strokeDasharray="2 4" />
                  <path className="fx-sp-l" pathLength={1} d="M6 46 L47.6 42 L89.2 38 L130.8 31 L172.4 23 L214 12" fill="none" stroke="#2174BA" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
                  <circle cx="214" cy="12" r="8" fill="#2174BA" opacity="0.14" />
                  <circle cx="214" cy="12" r="3.5" fill="#2174BA" />
                </svg>
                <div style={css("display: flex; justify-content: space-between; font-size: 11px; line-height: 14px; color: #475467")}>
                  <span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span>
                </div>
              </div>
            </div>
          </div>

          <figcaption className="fx-illus">
            <Ico d={I.info} className="fx-i fx-i-s" />
            Illustrative UI
            <button type="button" className="fx-pause" aria-pressed={still} onClick={toggleStill}>
              {still ? "Play motion" : "Pause motion"}
            </button>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
