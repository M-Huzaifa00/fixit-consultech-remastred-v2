"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useMotionPaused, useReducedMotion } from "@/lib/motion";
import { I, INTS, POOL, TAX } from "../data";
import { motionClock } from "../engine";
import { Ico, css, useFx } from "../ui";

function daysToJan15(now: Date) {
  let jan = new Date(now.getFullYear() + 1, 0, 15);
  if (now.getMonth() === 0 && now.getDate() <= 15) jan = new Date(now.getFullYear(), 0, 15);
  return Math.max(0, Math.ceil((jan.getTime() - now.getTime()) / 86400000));
}

/* Live ledger: the only part of the page that re-renders on a timer. A new row slides in every
   2.6s, but only while the ledger is on screen, the tab is visible, motion is not paused and the
   page is not being scrolled. Visibility is kept in a ref, so scrolling past never re-renders. */
function Ledger() {
  const { paused } = useMotionPaused();
  const reduce = useReducedMotion();
  const [tick, setTick] = useState(0);
  const [newCls, setNewCls] = useState("fx-newA");
  const visible = useRef(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([en]) => {
      visible.current = en.isIntersecting;
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduce || paused) return;
    const id = setInterval(() => {
      if (document.hidden || !visible.current || performance.now() - motionClock.scrollAt < 400) return;
      setTick((t) => t + 1);
      setNewCls((c) => (c === "fx-newA" ? "fx-newB" : "fx-newA"));
    }, 2600);
    return () => clearInterval(id);
  }, [reduce, paused]);

  const n = POOL.length;
  const rows = [0, 1, 2, 3, 4].map((j) => {
    const r = POOL[(((tick - j) % n) + n) % n];
    return { ...r, col: r.pos ? "#117A5F" : "#101828", cls: j === 0 ? newCls : "" };
  });
  return (
    <div ref={ref} className="fx-ledger" aria-label="Illustrative live ledger">
      <div className="fx-lg-h">
        <span className="fx-lg-d">Date</span>
        <span>Description</span>
        <span className="fx-lg-c">Category</span>
        <span style={css("text-align: right")}>Amount</span>
        <span />
      </div>
      {rows.map((r, j) => (
        <div key={j} className={"fx-lg-r " + r.cls}>
          <span className="fx-lg-d">{r.d}</span>
          <span className="fx-lg-n">{r.n}</span>
          <span className="fx-lg-c"><span className="fx-chip fx-chip-g">{r.c}</span></span>
          <span className="fx-amt" style={{ color: r.col }}>{r.a}</span>
          <span className="fx-dot" role="img" aria-label="Categorized" />
        </div>
      ))}
      <div className="fx-lg-foot">
        <span style={css("display: flex; align-items: center; gap: 8px")}>
          <span className="fx-dot fx-dot-p" />
          Updated as transactions come in
        </span>
        <span className="fx-cap">Illustrative</span>
      </div>
    </div>
  );
}

/* Days to Jan 15, written into the text node once a minute; never re-renders anything. */
function DaysToJan() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const upd = () => {
      const t = ref.current?.firstChild;
      if (t) t.nodeValue = String(daysToJan15(new Date()));
    };
    upd();
    const id = setInterval(upd, 60000);
    return () => clearInterval(id);
  }, []);
  return <span ref={ref}>{"—"}</span>;
}

export function Services() {
  const { openForm } = useFx();

  return (
    <section id="services" className="fx-sec" aria-labelledby="fx-svc-h" data-loop-zone>
      <div className="fx-wrap">
        <div className="fx-sh fx-sh-row">
          <div className="fx-rv" style={css("display: flex; flex-direction: column; gap: 16px; max-width: 680px")}>
            <h2 id="fx-svc-h" className="fx-h2">Four services, one team that owns them.</h2>
            <p className="fx-lead">
              The same people handle your books, your forecasts, your tax filings and your systems, from the first transaction to the board deck.
            </p>
          </div>
          <button type="button" className="fx-btn fx-btn-g fx-mag fx-rv" onClick={() => openForm("")}>
            Talk to the team
          </button>
        </div>
        <div className="fx-bento">
          <article className="fx-card fx-spot fx-lift fx-b-book fx-tile fx-rv">
            <div className="fx-tile-h">
              <span className="fx-ico"><Ico d={I.book} /></span>
              <h3 className="fx-h3">Bookkeeping &amp; Reporting</h3>
              <p className="fx-tile-p">Books kept current, closed every month and turned into reports you can act on — not a PDF you file away.</p>
            </div>
            <Ledger />
            <Link className="fx-more" href="/services/bookkeeping-reporting">Bookkeeping &amp; Reporting in detail</Link>
          </article>

          <article className="fx-card fx-spot fx-lift fx-b-cfo fx-tile fx-rv" style={css("--d: 1")}>
            <div className="fx-tile-h">
              <span className="fx-ico"><Ico d={I.trend} /></span>
              <h3 className="fx-h4">CFO &amp; Advisory</h3>
              <p className="fx-small">Forecasts, runway and fundraising support from people who’ve seen your numbers all year.</p>
            </div>
            <div className="fx-chart fx-draw">
              <div style={css("display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px")}>
                <span className="fx-cap" style={css("color: #475467")}>Cash balance, actual vs. forecast</span>
                <span className="fx-chip fx-chip-ok" style={css("height: 22px")}>+12.4%</span>
              </div>
              <svg viewBox="0 0 320 120" aria-hidden="true">
                <line x1="0" y1="30" x2="320" y2="30" stroke="#EEF1F4" />
                <line x1="0" y1="65" x2="320" y2="65" stroke="#EEF1F4" />
                <line x1="0" y1="100" x2="320" y2="100" stroke="#EEF1F4" />
                <path className="fx-area" d="M180 62 C220 54 260 42 320 24 L320 50 C260 66 220 74 180 62 Z" fill="#EAF3FA" />
                <path className="fx-ln-p" pathLength={1} d="M0 100 C30 96 50 90 80 88 S130 74 160 68 S175 63 180 62" fill="none" stroke="#2174BA" strokeWidth="2.5" strokeLinecap="round" />
                <path className="fx-ln-f" d="M180 62 C220 56 260 46 320 36" fill="none" stroke="#2174BA" strokeWidth="2.5" strokeDasharray="5 6" strokeLinecap="round" />
                <circle cx="180" cy="62" r="4.5" fill="#FFFFFF" stroke="#2174BA" strokeWidth="2.5" />
                <text x="186" y="88" fontSize="10" fill="#475467" fontFamily="Inter, sans-serif">Today</text>
              </svg>
            </div>
            <Link className="fx-more" href="/services/cfo-advisory">CFO &amp; Advisory in detail</Link>
          </article>

          <article className="fx-card fx-spot fx-lift fx-b-tax fx-tile fx-rv" style={css("--d: 2")}>
            <div className="fx-tile-h">
              <span className="fx-ico"><Ico d={I.receipt} /></span>
              <h3 className="fx-h4">Tax Preparation &amp; Filing</h3>
              <p className="fx-small">Every deadline tracked, every return filed — built on books that are already clean.</p>
            </div>
            <ul className="fx-tax-l fx-draw" aria-label="Illustrative tax calendar">
              {TAX.map((t, i) => (
                <li key={t.d} className="fx-tax-r">
                  <span className="fx-tax-d">{t.d}</span>
                  <span style={css("flex: 1; min-width: 0")}>{t.n}</span>
                  <span className="fx-tax-c" style={{ animationDelay: 300 + i * 260 + "ms" }} role="img" aria-label="Filed">
                    <Ico d={I.check} />
                  </span>
                </li>
              ))}
              <li className="fx-tax-r fx-tax-up">
                <span className="fx-tax-d">Jan 15</span>
                <span style={css("flex: 1; min-width: 0")}>Q4 estimated taxes</span>
                <span className="fx-chip fx-chip-b" style={css("height: 22px")}>in <DaysToJan /> days</span>
              </li>
            </ul>
            <Link className="fx-more" href="/services/tax-preparation-filing">Tax Preparation &amp; Filing in detail</Link>
          </article>

          <article className="fx-card fx-spot fx-lift fx-b-sys fx-tile fx-rv">
            <div className="fx-sys">
              <div className="fx-tile-h">
                <span className="fx-ico"><Ico d={I.cloud} /></span>
                <h3 className="fx-h3">Systems &amp; Cloud Setup</h3>
                <p className="fx-tile-p">We set up, migrate and connect your stack — accounting, payroll and expense tools — so data flows in on its own.</p>
                <Link className="fx-more" href="/services/systems-cloud-setup">Systems &amp; Cloud Setup in detail</Link>
              </div>
              <div className="fx-hub" aria-label="Systems we set up">
                {INTS.map((it, i) => (
                  <span key={it.n} className="fx-int">
                    <span className="fx-int-m" style={{ background: it.bg }}>{it.m}</span>
                    {it.n}
                    <span className="fx-dot fx-dot-p" style={{ animationDelay: (i * 0.3).toFixed(1) + "s" }} />
                  </span>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
