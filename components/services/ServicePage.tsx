"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type FormEvent, type KeyboardEvent, type MouseEvent } from "react";
import { I, P, PHONE, PHONE_HREF } from "../fixit/data";
import { useInterval, useScrollProgress, useTween } from "@/lib/hooks";
import { useMotionPaused, useReducedMotion } from "@/lib/motion";
import { submitConsultation } from "@/lib/consultation";
import { MegaMenus, type MegaKey } from "../fixit/MegaMenus";
import { industryStore } from "../fixit/industryStore";
import {
  HUB_NODES,
  LEDGER_POOL,
  SCENARIOS,
  STEPS_LEAD,
  SVC,
  SVC_HREF,
  SVC_ICO,
  SVC_META,
  SVC_ORDER,
  TAX_DATES,
  WHO,
  type SvcKey,
} from "./data";

const v = (o: Record<string, string | number>) => o as CSSProperties;

function Ico({ d, s, style }: { d: string; s?: boolean; style?: CSSProperties }) {
  return (
    <svg className={s ? "sv-i sv-i-s" : "sv-i"} viewBox="0 0 24 24" aria-hidden="true" style={style}>
      <path d={d} />
    </svg>
  );
}
const Arrow = () => (
  <svg className="sv-i sv-i-s sv-arr" viewBox="0 0 24 24" aria-hidden="true">
    <path d={I.arrow} />
  </svg>
);

/* Keeps Tab inside a dialog. */
function trapTab(e: KeyboardEvent<HTMLElement>, box: Element | null) {
  if (e.key !== "Tab" || !box) return;
  const f = box.querySelectorAll<HTMLElement>("button:not([disabled]), a[href], input, select, textarea");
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
}

/* ------------------------------------------------------------------ hero panels */

function RingArt() {
  return (
    <div className="sv-ring" aria-hidden="true">
      <svg viewBox="0 0 560 560">
        <circle cx="280" cy="280" r="270" fill="none" stroke="#8FC1EA" strokeOpacity="0.16" />
        <circle cx="280" cy="280" r="226" fill="none" stroke="#8FC1EA" strokeOpacity="0.3" strokeWidth="1.5" />
        <circle className="sv-breathe" cx="280" cy="280" r="226" fill="none" stroke="#8FC1EA" strokeWidth="2" />
        <g className="sv-arc">
          <circle cx="280" cy="280" r="226" fill="none" stroke="#8FC1EA" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="260 1160" style={{ filter: "drop-shadow(0 0 6px rgba(143,193,234,1))" }} />
        </g>
        <g className="sv-rot">
          <circle cx="280" cy="10" r="10" fill="#8FC1EA" opacity="0.2" />
          <circle cx="280" cy="10" r="4.5" fill="#8FC1EA" />
        </g>
        <g className="sv-rot-r">
          <circle cx="506" cy="280" r="3.5" fill="#5FD3AE" />
        </g>
      </svg>
    </div>
  );
}

function BookPanel({ live }: { live: boolean }) {
  const [tick, setTick] = useState(0);
  const [newCls, setNewCls] = useState<"sv-newA" | "sv-newB">("sv-newA");
  useInterval(() => {
    setTick((t) => t + 1);
    setNewCls((c) => (c === "sv-newA" ? "sv-newB" : "sv-newA"));
  }, live ? 2600 : null);
  const n = LEDGER_POOL.length;
  const rows = [0, 1, 2, 3].map((j) => ({ ...LEDGER_POOL[(((tick - j) % n) + n) % n], j }));
  return (
    <div className="sv-panel">
      <div className="sv-panel-h">
        <div>
          <div className="sv-panel-t">November close</div>
          <div className="sv-cap">Live ledger, updated as transactions come in</div>
        </div>
        <span className="sv-chip sv-ok"><span className="sv-dot sv-dot-p" />Live</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
        <svg className="sv-ringp" viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="42" fill="none" stroke="#EEF1F4" strokeWidth="10" />
          <circle className="sv-rp" pathLength={1} cx="50" cy="50" r="42" fill="none" stroke="#2174BA" strokeWidth="10" strokeLinecap="round" transform="rotate(-90 50 50)" style={{ strokeDashoffset: 0.06 }} />
          <text x="50" y="56" textAnchor="middle" style={{ font: "600 20px 'Inter Tight', Inter, sans-serif" }} fill="#0D2138">94%</text>
        </svg>
        <div style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 14, lineHeight: "20px", color: "#344054" }}>
          <span style={{ display: "flex", alignItems: "center", gap: 8 }}><span className="sv-dot" />1,284 of 1,284 matched</span>
          <span style={{ display: "flex", alignItems: "center", gap: 8 }}><span className="sv-dot" style={{ background: "#2174BA" }} />CPA review in progress</span>
          <span className="sv-cap">Reports due next</span>
        </div>
      </div>
      <div className="sv-lg" role="list" aria-label="Illustrative ledger">
        {rows.map((r) => (
          // key = the row's sequence number, so existing rows keep their DOM node and only the new top row animates in.
          <div role="listitem" key={tick - r.j} className={"sv-lg-r " + (r.j === 0 ? newCls : "")}>
            <span className="sv-lg-d">{r.d}</span>
            <span className="sv-lg-n">{r.n}</span>
            <span className="sv-amt" style={{ color: r.pos ? "#117A5F" : "#101828" }}>{r.a}</span>
            <span className="sv-dot" role="img" aria-label="Categorized" />
          </div>
        ))}
      </div>
    </div>
  );
}

function CfoPanel({ reduce }: { reduce: boolean }) {
  const [scen, setScen] = useState(0);
  const [drawN, setDrawN] = useState(0);
  const runway = useTween(SCENARIOS[scen].r, 600, reduce);
  const pick = (i: number) => {
    if (i === scen) return;
    setScen(i);
    setDrawN((d) => d + 1);
  };
  return (
    <div className="sv-panel">
      <div className="sv-panel-h">
        <div>
          <div className="sv-panel-t">Cash runway</div>
          <div className="sv-cap">Pick a scenario to compare</div>
        </div>
        <span className="sv-big" aria-live="polite">{runway.toFixed(1)} mo</span>
      </div>
      <div className="sv-scen" role="group" aria-label="Scenario">
        {SCENARIOS.map((s, i) => (
          <button key={s.n} type="button" className="sv-sc" aria-pressed={i === scen} onClick={() => pick(i)}>
            {s.n}
          </button>
        ))}
      </div>
      <div className="sv-chart">
        <svg viewBox="0 0 460 200" aria-hidden="true">
          <line x1="0" y1="40" x2="460" y2="40" stroke="#EEF1F4" />
          <line x1="0" y1="100" x2="460" y2="100" stroke="#EEF1F4" />
          <line x1="0" y1="160" x2="460" y2="160" stroke="#EEF1F4" />
          <line x1="0" y1="199.5" x2="460" y2="199.5" stroke="#E4E7EC" />
          <line x1="200" y1="10" x2="200" y2="200" stroke="#D0D5DD" strokeDasharray="3 4" />
          <text x="206" y="22" fill="#475467" style={{ font: "11px Inter, sans-serif" }}>Today</text>
          <path d="M0 150 C40 140 80 120 120 112 S180 92 200 86" fill="none" stroke="#0D2138" strokeWidth="2.5" strokeLinecap="round" />
          <path className={drawN % 2 ? "sv-draw2" : "sv-draw"} pathLength={1} d={SCENARIOS[scen].d} fill="none" stroke="#2174BA" strokeWidth="2.5" strokeDasharray="1" strokeLinecap="round" />
          <circle cx="200" cy="86" r="5" fill="#FFFFFF" stroke="#0D2138" strokeWidth="2.5" />
        </svg>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#475467", marginTop: 6 }} aria-hidden="true">
        <span>Jul</span><span>Sep</span><span>Nov</span><span>Jan</span><span>Mar</span><span>May</span>
      </div>
    </div>
  );
}

function daysToJan15(now: Date) {
  let jan = new Date(now.getFullYear() + 1, 0, 15);
  if (now.getMonth() === 0 && now.getDate() <= 15) jan = new Date(now.getFullYear(), 0, 15);
  return Math.max(0, Math.ceil((jan.getTime() - now.getTime()) / 86400000));
}

function TaxPanel() {
  // The countdown is computed in the browser (and refreshed each minute), never at build time.
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
  }, []);
  useInterval(() => setNow(new Date()), 60000);
  let yearPct = "0%";
  if (now) {
    const start = new Date(now.getFullYear(), 0, 1).getTime();
    const end = new Date(now.getFullYear() + 1, 0, 1).getTime();
    yearPct = Math.round(((now.getTime() - start) / (end - start)) * 100) + "%";
  }
  return (
    <div className="sv-panel">
      <div className="sv-panel-h">
        <div>
          <div className="sv-panel-t">Tax calendar</div>
          <div className="sv-cap">Every deadline in one place</div>
        </div>
        <span className="sv-chip sv-b">This year</span>
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 16, marginBottom: 14 }}>
        <div>
          <div className="sv-cap">Next deadline: Q4 estimates, Jan 15</div>
          <div className="sv-big" aria-live="polite">{now ? daysToJan15(now) : "—"} days</div>
        </div>
        <span className="sv-chip sv-ok">On track</span>
      </div>
      <div className="sv-yr" aria-hidden="true"><span style={{ width: yearPct }} /></div>
      <ul className="sv-tx" style={{ marginTop: 16 }}>
        {TAX_DATES.map((t, i) => (
          <li key={t.d} className="sv-tx-r">
            <span className="sv-tx-d">{t.d}</span>
            <span style={{ flex: 1, minWidth: 0 }}>{t.n}</span>
            <span className="sv-tx-c" style={{ animationDelay: 600 + i * 280 + "ms" }} role="img" aria-label="Filed">
              <Ico d={I.check} />
            </span>
          </li>
        ))}
        <li className="sv-tx-r sv-tx-up">
          <span className="sv-tx-d">Jan 15</span>
          <span style={{ flex: 1, minWidth: 0 }}>Q4 estimated taxes</span>
          <span className="sv-chip sv-b" style={{ height: 22 }}>Upcoming</span>
        </li>
      </ul>
    </div>
  );
}

function SysPanel() {
  const cx = 230;
  const cy = 200;
  const R = 150;
  const pts = HUB_NODES.map((n, i) => {
    const a = (i * Math.PI) / 3;
    return { ...n, x: +(cx + R * Math.sin(a)).toFixed(1), y: +(cy - R * Math.cos(a)).toFixed(1) };
  });
  return (
    <div className="sv-panel">
      <div className="sv-panel-h">
        <div>
          <div className="sv-panel-t">Your connected stack</div>
          <div className="sv-cap">Data flowing into one ledger</div>
        </div>
        <span className="sv-chip sv-ok"><span className="sv-dot sv-dot-p" />6 connected</span>
      </div>
      <div className="sv-hub">
        <svg viewBox="0 0 460 400" aria-hidden="true">
          {pts.map((p, i) => (
            <g key={p.ab}>
              <line x1={p.x} y1={p.y} x2={cx} y2={cy} stroke="#D6E7F5" strokeWidth="2" />
              <line className="sv-flow" x1={p.x} y1={p.y} x2={cx} y2={cy} stroke="#2174BA" strokeWidth="3" strokeLinecap="round" style={{ animationDelay: (-0.43 * i).toFixed(2) + "s" }} />
            </g>
          ))}
          <circle cx={cx} cy={cy} r="44" fill="#0D2138" />
          <circle cx={cx} cy={cy} r="54" fill="none" stroke="#2174BA" strokeOpacity="0.25" strokeWidth="8" />
          <text x={cx} y="206" textAnchor="middle" fill="#FFFFFF" style={{ font: "700 17px 'Inter Tight', Inter, sans-serif" }}>FixIT</text>
          {pts.map((p) => (
            <g key={p.ab} className="sv-node">
              <rect x={p.x - 58} y={p.y - 20} width="116" height="40" rx="12" fill="#FFFFFF" stroke="#E4E7EC" />
              <rect x={p.x - 50} y={p.y - 12} width="24" height="24" rx="6" fill={p.c} />
              <text x={p.x - 38} y={p.y + 4} textAnchor="middle" style={{ fill: "#FFFFFF", fontSize: 10 }}>{p.ab}</text>
              <text x={p.x - 20} y={p.y + 4}>{p.n}</text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

const FLOATS: Record<SvcKey, { pos: CSSProperties; ico: string; ok?: boolean; b: string; t: string }> = {
  book: { pos: { left: -28, bottom: -28, animationDelay: "-2s" }, ico: I.check, ok: true, b: "$0.00", t: "difference" },
  cfo: { pos: { right: -24, bottom: -28, animationDelay: "-4s" }, ico: SVC_ICO.bars, b: "Board pack", t: "ready for Thursday" },
  tax: { pos: { left: -28, bottom: -28, animationDelay: "-3s" }, ico: SVC_ICO.shield, b: "Audit support", t: "records ready" },
  sys: { pos: { right: -24, bottom: -28, animationDelay: "-5s" }, ico: I.sync, ok: true, b: "Feeds synced", t: "2 minutes ago" },
};

/* ------------------------------------------------------------------ page */

export default function ServicePage({ k }: { k: SvcKey }) {
  const s = SVC[k];
  const N = s.steps.length;
  const { paused, togglePaused } = useMotionPaused();
  const reduce = useReducedMotion();

  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState<MegaKey>(null);
  const [drawer, setDrawer] = useState(false);
  const [faq, setFaq] = useState(0);
  const [stepOn, setStepOn] = useState(N - 1);
  const [modal, setModal] = useState<null | "form" | "sent">(null);
  const [prefill, setPrefill] = useState("");
  const [sending, setSending] = useState(false);
  const [sendErr, setSendErr] = useState(false);

  const progRef = useRef<HTMLSpanElement>(null);
  const visRef = useRef<HTMLElement>(null);
  const returnTo = useRef<HTMLElement | null>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  /* Header state, progress line and the step that is "on" (top above 60% of the viewport). */
  useScrollProgress(
    useCallback((p: number, y: number) => {
      progRef.current?.style.setProperty("--prog", p.toFixed(4));
      setScrolled(y > 24);
      const els = document.querySelectorAll("[data-step]");
      if (!els.length) return;
      let cur = -1;
      const line = window.innerHeight * 0.6;
      els.forEach((el, i) => {
        if (el.getBoundingClientRect().top < line) cur = i;
      });
      setStepOn(cur);
    }, [])
  );

  /* Reveal on scroll. Only elements that start well below the fold are hidden-then-shown,
     so nothing is ever invisible by default. */
  useEffect(() => {
    if (reduce || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (ents) => {
        ents.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("sv-go");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px 12% 0px" }
    );
    const vh = window.innerHeight;
    document.querySelectorAll(".sv-rv").forEach((el) => {
      if (el.getBoundingClientRect().top > vh * 1.12) io.observe(el);
    });
    return () => io.disconnect();
  }, [reduce]);

  /* Magnetic buttons (6px / 4px) and the hero panel parallax, batched per frame.
     Off for touch input and reduced motion. */
  useEffect(() => {
    if (reduce) return;
    const w = window;
    let raf = 0;
    let pending: PointerEvent | null = null;
    let lastMag: HTMLElement | null = null;
    const apply = () => {
      raf = 0;
      const e = pending;
      pending = null;
      if (!e) return;
      const t = e.target as HTMLElement | null;
      const mg = e.pointerType !== "touch" && t?.closest ? t.closest<HTMLElement>(".sv-mag") : null;
      if (lastMag && lastMag !== mg) {
        lastMag.style.setProperty("--tx", "0px");
        lastMag.style.setProperty("--ty", "0px");
      }
      if (mg) {
        const r = mg.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
        const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
        mg.style.setProperty("--tx", (Math.max(-1, Math.min(1, dx)) * 6).toFixed(1) + "px");
        mg.style.setProperty("--ty", (Math.max(-1, Math.min(1, dy)) * 4).toFixed(1) + "px");
      }
      lastMag = mg;
      const vis = visRef.current;
      if (vis && w.innerWidth > 1100 && e.pointerType !== "touch") {
        const r = vis.getBoundingClientRect();
        if (r.bottom > 0 && r.top < w.innerHeight) {
          vis.style.setProperty("--px", (e.clientX / w.innerWidth - 0.5).toFixed(3));
          vis.style.setProperty("--py", (e.clientY / w.innerHeight - 0.5).toFixed(3));
        }
      }
    };
    const onMove = (e: PointerEvent) => {
      pending = e;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
      if (lastMag) {
        lastMag.style.setProperty("--tx", "0px");
        lastMag.style.setProperty("--ty", "0px");
      }
    };
  }, [reduce]);

  /* ----- modal ----- */
  const openWith = useCallback((val: string) => {
    returnTo.current = document.activeElement as HTMLElement | null;
    setPrefill(val || "");
    setSendErr(false);
    setMenu(null);
    setModal("form");
    setTimeout(() => document.getElementById("sv-f-name")?.focus(), 60);
  }, []);
  const openForm = () => openWith("");
  const closeForm = useCallback(() => {
    setModal(null);
    const r = returnTo.current;
    if (r && r.focus) setTimeout(() => r.focus(), 0);
  }, []);
  const formSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setSendErr(false);
    const ok = await submitConsultation(e.currentTarget, SVC_HREF[k]);
    setSending(false);
    if (ok) setModal("sent");
    else setSendErr(true);
  };
  const ctaSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const inp = e.currentTarget.querySelector("input");
    openWith(inp ? inp.value : "");
  };

  /* ----- drawer: focus the close button on open, give focus back to the burger on close ----- */
  const drawerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (drawer) drawerRef.current?.querySelector<HTMLElement>(".sv-x")?.focus();
  }, [drawer]);
  const closeDrawer = () => {
    setDrawer(false);
    setTimeout(() => burgerRef.current?.focus(), 0);
  };

  const fl = FLOATS[k];
  const lazy = { loading: "lazy" as const, decoding: "async" as const };

  return (
    <div className={"sv-root " + (paused ? "sv-still" : "")}>
      <div className="sv" id="top">
        <a className="sv-skip" href="#main">Skip to content</a>

        {/* ------------------------------------------------ header */}
        <header
          className={"sv-hdr " + (scrolled ? "is-s" : "")}
          onMouseLeave={() => setMenu(null)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setMenu(null);
          }}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setMenu(null);
          }}
        >
          <div className="sv-wrap sv-hdr-in">
            <Link href="/" className="sv-logo" aria-label="FixIT Consul-Tech home">
              <img src={P.logoWhite} alt="FixIT Consul-Tech" width={104} height={36} />
            </Link>
            <nav className="sv-nav" aria-label="Main">
              <Link className="sv-nl" href="/#why" onMouseEnter={() => setMenu(null)}>Why FixIT</Link>
              <button
                type="button"
                className={"sv-nl " + (menu === "svc" ? "is-o" : "")}
                aria-current="page"
                aria-expanded={menu === "svc"}
                aria-controls="fx-mega-svc"
                onClick={() => setMenu((m) => (m === "svc" ? null : "svc"))}
                onMouseEnter={() => setMenu("svc")}
              >
                Services
                <svg className="sv-i sv-chev" viewBox="0 0 24 24" aria-hidden="true"><path d={I.chev} /></svg>
              </button>
              <button
                type="button"
                className={"sv-nl " + (menu === "ind" ? "is-o" : "")}
                aria-expanded={menu === "ind"}
                aria-controls="fx-mega-ind"
                onClick={() => setMenu((m) => (m === "ind" ? null : "ind"))}
                onMouseEnter={() => setMenu("ind")}
              >
                Industries
                <svg className="sv-i sv-chev" viewBox="0 0 24 24" aria-hidden="true"><path d={I.chev} /></svg>
              </button>
              <Link className="sv-nl" href="/#customers" onMouseEnter={() => setMenu(null)}>Customers</Link>
              <Link className="sv-nl" href="/#pricing" onMouseEnter={() => setMenu(null)}>Pricing</Link>
              <Link className="sv-nl" href="/#resources" onMouseEnter={() => setMenu(null)}>Resources</Link>
            </nav>
            <div className="sv-hdr-r">
              <a className="sv-nl sv-hide-t" href="#signin">Sign in</a>
              <button type="button" className="sv-btn sv-btn-p sv-btn-sm sv-mag" onClick={openForm}>
                Schedule a call
                <Arrow />
              </button>
              <button
                ref={burgerRef}
                type="button"
                className="sv-burger"
                aria-label="Open menu"
                aria-expanded={drawer}
                onClick={() => {
                  setMenu(null);
                  setDrawer(true);
                }}
              >
                <Ico d={I.menu} />
              </button>
            </div>
          </div>
          <MegaMenus
            menu={menu}
            onHome={false}
            currentHref={SVC_HREF[k]}
            onOpen={setMenu}
            onClose={() => setMenu(null)}
            onPickInd={industryStore.preset}
          />
          <span ref={progRef} className="sv-prog" aria-hidden="true" />
        </header>

        <main id="main" tabIndex={-1}>
          {/* ------------------------------------------------ hero */}
          <section className="sv-hero" aria-labelledby="sv-h1">
            <div className="sv-wrap sv-hero-g">
              <div className="sv-hero-c">
                <nav className="sv-crumb" aria-label="Breadcrumb">
                  <Link href="/">Home</Link>
                  <span aria-hidden="true">/</span>
                  <span>Services</span>
                  <span aria-hidden="true">/</span>
                  <span aria-current="page" style={{ color: "#FFFFFF" }}>{s.name}</span>
                </nav>
                <h1 id="sv-h1" className="sv-h1">
                  <span className="sv-ln"><span>{s.h1[0]}</span></span>
                  <span className="sv-ln"><span>{s.h1[1]}</span></span>
                </h1>
                <p className="sv-sub">{s.sub}</p>
                <div className="sv-btns">
                  <button type="button" className="sv-btn sv-btn-p sv-mag" style={{ height: 52, fontSize: 16 }} onClick={openForm}>
                    Schedule a free consultation
                    <Arrow />
                  </button>
                  <a className="sv-btn sv-btn-g" style={{ height: 52, fontSize: 16 }} href="#included">See what’s included</a>
                </div>
                <div className="sv-pod">
                  <div className="sv-avs">
                    <img src={P.asad} alt="" width={36} height={36} />
                    <img src={P.azfar} alt="" width={36} height={36} />
                    <img src={P.waqas} alt="" width={36} height={36} />
                    <img src={P.saad} alt="" width={36} height={36} />
                  </div>
                  <span><strong>Your pod</strong> of accountants, reviewers and a lead</span>
                </div>
              </div>
              <figure className="sv-vis" ref={visRef}>
                <div className="sv-halo" aria-hidden="true" />
                <RingArt />
                {k === "book" && <BookPanel live={!reduce && !paused} />}
                {k === "cfo" && <CfoPanel reduce={reduce} />}
                {k === "tax" && <TaxPanel />}
                {k === "sys" && <SysPanel />}
                <div className="sv-float" style={fl.pos} aria-hidden="true">
                  <span className="sv-ico" style={{ width: 36, height: 36, ...(fl.ok ? { background: "#E7F6F1", color: "#117A5F" } : null) }}>
                    <Ico d={fl.ico} s />
                  </span>
                  <span><strong>{fl.b}</strong>{fl.t}</span>
                </div>
                <figcaption className="sv-illus">
                  Illustrative UI
                  <button type="button" className="sv-pause" aria-pressed={paused} onClick={togglePaused}>
                    {paused ? "Play motion" : "Pause motion"}
                  </button>
                </figcaption>
              </figure>
            </div>
          </section>

          {/* ------------------------------------------------ proof */}
          <section className="sv-proof" aria-label="Proof">
            <div className="sv-wrap sv-proof-g">
              {s.proof.map(([n, l]) => (
                <div key={l} className="sv-proof-i">
                  <span className="sv-proof-n">{n}</span>
                  <span className="sv-proof-l">{l}</span>
                </div>
              ))}
            </div>
          </section>

          {/* ------------------------------------------------ included */}
          <section id="included" className="sv-sec" aria-labelledby="sv-inc-h">
            <div className="sv-wrap">
              <div className="sv-head sv-rv">
                <h2 id="sv-inc-h" className="sv-h2">{s.incH}</h2>
                <p className="sv-lead">{s.incLead}</p>
              </div>
              <div className="sv-inc">
                {s.inc.map((c, i) => (
                  <article key={c.h} className="sv-card sv-rv" style={v({ "--d": i % 3 })}>
                    <span className="sv-ico"><Ico d={c.ico} /></span>
                    <h3>{c.h}</h3>
                    <p>{c.p}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* ------------------------------------------------ steps */}
          <section className="sv-sec sv-soft" aria-labelledby="sv-st-h">
            <div className="sv-wrap sv-steps-g">
              <div className="sv-steps-h">
                <h2 id="sv-st-h" className="sv-h2">{s.stepsH}</h2>
                <p className="sv-lead">{STEPS_LEAD}</p>
                <button type="button" className="sv-btn sv-btn-p sv-mag" style={{ alignSelf: "flex-start" }} onClick={openForm}>
                  Schedule a free consultation
                  <Arrow />
                </button>
              </div>
              <div className="sv-steps-w">
                <div className="sv-rail" aria-hidden="true">
                  <span style={{ height: (N > 1 ? Math.max(0, Math.min(100, (stepOn / (N - 1)) * 100)) : 100).toFixed(1) + "%" }} />
                </div>
                <ol>
                  {s.steps.map((st, i) => (
                    <li key={st.h} className={"sv-step " + (i <= stepOn ? "is-on" : "")} data-step={i}>
                      <span className="sv-step-n" aria-hidden="true">{i + 1}</span>
                      <h3>{st.h}</h3>
                      <p>{st.p}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>

          {/* ------------------------------------------------ deliverables */}
          <section className="sv-sec" aria-labelledby="sv-del-h">
            <div className="sv-wrap sv-del-g">
              <div className="sv-del-l sv-rv">
                <h2 id="sv-del-h" className="sv-h2">{s.delH}</h2>
                <p className="sv-lead">{s.delLead}</p>
                <ul className="sv-del-ul">
                  {s.del.map((d) => (
                    <li key={d}>
                      <Ico d={I.check} s />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <figure className="sv-doc sv-rv" style={v({ "--d": 1 })}>
                <div className="sv-sheet">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                    <span className="sv-panel-t">{s.sheetT}</span>
                    <span className="sv-chip sv-ok">Delivered</span>
                  </div>
                  {s.sheet.map(([a, b]) => (
                    <div key={a} className="sv-sheet-r">
                      <span>{a}</span>
                      <strong>{b}</strong>
                    </div>
                  ))}
                  <p className="sv-note">{s.note}</p>
                  <span className="sv-cap">Illustrative example</span>
                </div>
              </figure>
            </div>
          </section>

          {/* ------------------------------------------------ who */}
          <section className="sv-sec sv-grey" aria-labelledby="sv-who-h">
            <div className="sv-wrap">
              <div className="sv-head sv-rv">
                <h2 id="sv-who-h" className="sv-h2">Built for where you are now.</h2>
                <p className="sv-lead">The same service, scoped to your stage.</p>
              </div>
              <div className="sv-who">
                {WHO.map((c, i) => (
                  <article key={c.h} className="sv-card sv-rv" style={v({ "--d": i })}>
                    <span className="sv-ico"><Ico d={c.ico} /></span>
                    <h3>{c.h}</h3>
                    <p>{c.p}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* ------------------------------------------------ quote */}
          <section className="sv-sec" aria-label="Client quote">
            <div className="sv-wrap">
              <figure className="sv-quote sv-rv">
                <span className="sv-chip sv-ok" style={{ height: 30, fontSize: 13 }}>
                  <svg className="sv-star" viewBox="0 0 24 24" aria-hidden="true"><path d={I.star} /></svg>
                  5.0 on Capterra and GetApp
                </span>
                <blockquote className="sv-q">{s.quote.q}</blockquote>
                <figcaption className="sv-person">
                  <span className="sv-ini" aria-hidden="true">{s.quote.ini}</span>
                  <span>
                    <span style={{ display: "block", fontWeight: 600 }}>{s.quote.name}</span>
                    <span style={{ display: "block", fontSize: 14, color: "#475467" }}>{s.quote.role}</span>
                  </span>
                </figcaption>
              </figure>
            </div>
          </section>

          {/* ------------------------------------------------ faq */}
          <section className="sv-sec sv-soft" aria-labelledby="sv-faq-h">
            <div className="sv-wrap">
              <div className="sv-head">
                <h2 id="sv-faq-h" className="sv-h2">{s.faqH}</h2>
              </div>
              <div className="sv-faq">
                {s.faq.map((f, i) => (
                  <div key={f.q} className={"sv-fq " + (faq === i ? "is-open" : "")}>
                    <h3 style={{ margin: 0 }}>
                      <button
                        type="button"
                        className="sv-fq-b"
                        id={"sv-fq-b" + i}
                        aria-expanded={faq === i}
                        aria-controls={"sv-fq-p" + i}
                        onClick={() => setFaq((cur) => (cur === i ? -1 : i))}
                      >
                        <span>{f.q}</span>
                        <span className="sv-fq-i" aria-hidden="true"><Ico d="M12 5v14M5 12h14" s /></span>
                      </button>
                    </h3>
                    <div className="sv-fq-a" id={"sv-fq-p" + i} role="region" aria-labelledby={"sv-fq-b" + i} inert={faq !== i}>
                      <div>
                        <p>{f.tbd ? <span className="sv-tbd">{f.a}</span> : f.a}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ------------------------------------------------ related */}
          <section className="sv-sec" aria-labelledby="sv-rel-h">
            <div className="sv-wrap">
              <div className="sv-head">
                <h2 id="sv-rel-h" className="sv-h2">Pairs well with</h2>
              </div>
              <div className="sv-rel">
                {s.related.map((key) => (
                  <Link key={key} href={SVC_HREF[key]} className="sv-rv">
                    <span className="sv-ico"><Ico d={SVC_META[key].ico} /></span>
                    <h3>{SVC_META[key].name}</h3>
                    <p style={{ fontSize: 15, lineHeight: "23px", color: "#475467" }}>{SVC_META[key].pitch}</p>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* ------------------------------------------------ cta */}
          <section className="sv-cta" aria-labelledby="sv-cta-h">
            <div className="sv-wrap sv-cta-g">
              <div>
                <h2 id="sv-cta-h">{s.ctaH}</h2>
                <p>A free consultation with the people who’d do the work. We’ll look at where you are, what you use and what you need next.</p>
                <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap", marginTop: 28 }}>
                  <button type="button" className="sv-btn sv-btn-p sv-mag" style={{ background: "#FFFFFF", color: "#0D2138" }} onClick={openForm}>
                    Schedule a free consultation
                    <Arrow />
                  </button>
                  <a className="sv-phone" href={PHONE_HREF}>
                    <Ico d={I.phone} s />
                    {PHONE}
                  </a>
                </div>
              </div>
              <form className="sv-cta-f" onSubmit={ctaSubmit}>
                <label className="sv-lbl" htmlFor="sv-cta-email">Work email</label>
                <input id="sv-cta-email" className="sv-in" type="email" name="email" autoComplete="email" placeholder="you@company.com" required />
                <button type="submit" className="sv-btn sv-btn-p" style={{ width: "100%" }}>Get my free consultation</button>
                <p style={{ fontSize: 13, lineHeight: "19px", color: "#C9D4E0", margin: 0 }}>We’ll ask a few quick questions next. No spam, ever.</p>
              </form>
            </div>
          </section>
        </main>

        {/* ------------------------------------------------ footer (no giant wordmark on service pages) */}
        <footer className="sv-foot">
          <div className="sv-wrap">
            <div className="sv-foot-g">
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <img src={P.logoWhite} alt="FixIT Consul-Tech" width={138} height={48} style={{ display: "block", height: 40, width: "auto", alignSelf: "flex-start" }} {...lazy} />
                <p style={{ fontSize: 15, lineHeight: "24px", maxWidth: 300 }}>Bookkeeping, tax and CFO services, one team for all your accounting needs, since 2016.</p>
                <a href={PHONE_HREF}>{PHONE}</a>
                <a href="mailto:sales@fixitconsultech.com">sales@fixitconsultech.com</a>
              </div>
              <nav aria-label="Services">
                <h2 className="sv-fh">Services</h2>
                <ul>
                  {SVC_ORDER.map((key) => (
                    <li key={key}>
                      <Link href={SVC_HREF[key]} aria-current={key === k ? "page" : undefined}>{SVC_META[key].name}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <nav aria-label="Company">
                <h2 className="sv-fh">Company</h2>
                <ul>
                  <li><Link href="/">Home</Link></li>
                  <li><Link href="/#why">Why FixIT</Link></li>
                  <li><Link href="/#customers">Customers</Link></li>
                  <li><Link href="/#pricing">Pricing</Link></li>
                </ul>
              </nav>
              <div>
                <h2 className="sv-fh">Locations</h2>
                <ul>
                  <li>Miami Lakes, FL</li>
                  <li>Houston, TX</li>
                  <li>Vancouver, CA</li>
                  <li>Islamabad, PK</li>
                </ul>
              </div>
            </div>
            <div className="sv-legal">
              <span>© 2026 FixIT Consul-Tech. All rights reserved.</span>
              <a href="#top">Back to top ↑</a>
            </div>
          </div>
        </footer>
      </div>

      {/* ------------------------------------------------ overlays sit outside the .sv container */}
      {modal && (
        <div
          className="sv-modal-bg"
          onClick={(e: MouseEvent<HTMLDivElement>) => {
            if (e.target === e.currentTarget) closeForm();
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") return closeForm();
            trapTab(e, e.currentTarget.querySelector(".sv-modal"));
          }}
        >
          <div className="sv-modal" role="dialog" aria-modal="true" aria-labelledby="sv-m-h">
            <button type="button" className="sv-x" aria-label="Close" onClick={closeForm}>
              <Ico d={I.close} />
            </button>
            {modal === "form" && (
              <>
                <div style={{ paddingRight: 48 }}>
                  <h2 id="sv-m-h" style={{ font: "500 28px/34px 'Inter Tight', Inter, sans-serif", color: "#0D2138" }}>Schedule a free consultation</h2>
                  <p style={{ fontSize: 15, lineHeight: "23px", color: "#475467", margin: "6px 0 0" }}>{s.modalSub}</p>
                </div>
                <form className="sv-fg" onSubmit={formSubmit} aria-busy={sending}>
                  <div className="sv-f">
                    <label className="sv-lbl" htmlFor="sv-f-name">Name</label>
                    <input id="sv-f-name" className="sv-in" name="name" autoComplete="name" required />
                  </div>
                  <div className="sv-f">
                    <label className="sv-lbl" htmlFor="sv-f-co">Company</label>
                    <input id="sv-f-co" className="sv-in" name="company" autoComplete="organization" required />
                  </div>
                  <div className="sv-f">
                    <label className="sv-lbl" htmlFor="sv-f-size">Company size</label>
                    <select id="sv-f-size" className="sv-in" name="size" required defaultValue="">
                      <option value="">Select…</option>
                      <option>1–10 people</option>
                      <option>11–50 people</option>
                      <option>51–200 people</option>
                      <option>201–500 people</option>
                      <option>500+ people</option>
                    </select>
                  </div>
                  <div className="sv-f">
                    <label className="sv-lbl" htmlFor="sv-f-turn">Annual turnover</label>
                    <select id="sv-f-turn" className="sv-in" name="turnover" required defaultValue="">
                      <option value="">Select…</option>
                      <option>$100K–$500K</option>
                      <option>$500K–$1M</option>
                      <option>$1M–$5M</option>
                      <option>$5M+</option>
                    </select>
                  </div>
                  <div className="sv-f">
                    <label className="sv-lbl" htmlFor="sv-f-phone">Phone <span style={{ color: "#475467", fontWeight: 400 }}>(optional)</span></label>
                    <input id="sv-f-phone" className="sv-in" type="tel" name="phone" autoComplete="tel" />
                  </div>
                  <div className="sv-f">
                    <label className="sv-lbl" htmlFor="sv-f-email">Work email</label>
                    <input id="sv-f-email" className="sv-in" type="email" name="email" autoComplete="email" required defaultValue={prefill} />
                  </div>
                  <div className="sv-f sv-fw">
                    <label className="sv-lbl" htmlFor="sv-f-web">Website <span style={{ color: "#475467", fontWeight: 400 }}>(optional)</span></label>
                    <input id="sv-f-web" className="sv-in" type="url" name="website" autoComplete="url" placeholder="https://" />
                  </div>
                  {sendErr && (
                    <p className="sv-err sv-fw" role="alert">
                      We couldn’t send that just now. Please try again or call <a href={PHONE_HREF}>{PHONE}</a>.
                    </p>
                  )}
                  <div className="sv-fw" style={{ display: "flex", justifyContent: "flex-end" }}>
                    <button type="submit" className="sv-btn sv-btn-p" disabled={sending}>
                      Request consultation
                      <Arrow />
                    </button>
                  </div>
                </form>
              </>
            )}
            {modal === "sent" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 12, alignItems: "flex-start" }}>
                <h2 id="sv-m-h" style={{ font: "500 28px/34px 'Inter Tight', Inter, sans-serif", color: "#0D2138" }}>Consultation requested</h2>
                <p style={{ fontSize: 16, lineHeight: "26px", color: "#475467", margin: 0 }}>
                  We’ll email you to book a time that suits you. You can also call <a href={PHONE_HREF}>{PHONE}</a>.
                </p>
                <button type="button" className="sv-btn sv-btn-g" onClick={closeForm}>Back to the page</button>
              </div>
            )}
          </div>
        </div>
      )}

      {drawer && (
        <div
          ref={drawerRef}
          className="sv-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          onKeyDown={(e) => {
            if (e.key === "Escape") return closeDrawer();
            trapTab(e, e.currentTarget);
          }}
        >
          <div className="sv-drawer-h">
            <img src={P.logoWhite} alt="FixIT Consul-Tech" style={{ height: 30, width: "auto" }} />
            <button type="button" className="sv-x" style={{ position: "static", background: "rgba(143,193,234,.12)", color: "#FFFFFF" }} aria-label="Close menu" onClick={closeDrawer}>
              <Ico d={I.close} />
            </button>
          </div>
          <div className="sv-drawer-b">
            {SVC_ORDER.map((key) => (
              <Link key={key} className="sv-dl" href={SVC_HREF[key]} aria-current={key === k ? "page" : undefined} onClick={() => setDrawer(false)}>
                {SVC_META[key].name}
              </Link>
            ))}
            <Link className="sv-dl" href="/" onClick={() => setDrawer(false)}>Home</Link>
            <button
              type="button"
              className="sv-btn sv-btn-p"
              style={{ marginTop: 16, height: 52 }}
              onClick={() => {
                setDrawer(false);
                openWith("");
              }}
            >
              Schedule a call
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
