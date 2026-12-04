"use client";

import { useLayoutEffect, useRef, type KeyboardEvent } from "react";
import { useIndustry } from "../industryStore";
import { CPA_ROWS, I, INDS, PAYER, RE_ROWS, SAAS_BARS, VET_ROWS } from "../data";
import { Arrow, Ico, css, useFx } from "../ui";

const kvFor = (i: number) => INDS[i].kpis.map((k) => k.v);
const fd = (i: number, base: number, gap: number) => base + i * gap + "ms";

const fmt = (k: (typeof INDS)[number]["kpis"][number], v: number) => k.pre + Number(v).toFixed(k.dec) + k.suf;

export function Industries() {
  const { pickInd } = useFx();
  const { ind, fading } = useIndustry();
  const kpiRef = useRef<HTMLDivElement>(null);
  const shown = useRef<number[]>(kvFor(0));
  const prevInd = useRef(0);

  // KPI values count from the previous industry's numbers to the new ones. React renders the final
  // values; this only rewrites the text nodes in between, so the tween costs no re-renders.
  useLayoutEffect(() => {
    if (ind === prevInd.current) return;
    prevInd.current = ind;
    const from = shown.current;
    const to = kvFor(ind);
    const nodes = Array.from(kpiRef.current?.querySelectorAll(".fx-kpi-v") ?? []).map((el) => el.firstChild as Text | null);
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      shown.current = to;
      return;
    }
    const kp = INDS[ind].kpis;
    const write = (vals: number[]) => nodes.forEach((n, j) => n && (n.nodeValue = fmt(kp[j], vals[j])));
    write(from);
    let raf = 0;
    const st = performance.now();
    const run = (now: number) => {
      const p = Math.min(1, (now - st) / 480);
      const e = 1 - Math.pow(1 - p, 3);
      const cur = to.map((v, j) => from[j] + (v - from[j]) * e);
      shown.current = cur;
      write(cur);
      if (p < 1) raf = requestAnimationFrame(run);
      else shown.current = to;
    };
    raf = requestAnimationFrame(run);
    return () => {
      cancelAnimationFrame(raf);
      write(to);
      shown.current = to;
    };
  }, [ind]);

  const data = INDS[ind];
  const kpis = data.kpis.map((k) => ({ ...k, val: fmt(k, k.v) }));

  const tabKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const n = INDS.length;
    let i = ind;
    if (e.key === "ArrowRight") i = (i + 1) % n;
    else if (e.key === "ArrowLeft") i = (i - 1 + n) % n;
    else if (e.key === "Home") i = 0;
    else if (e.key === "End") i = n - 1;
    else return;
    e.preventDefault();
    pickInd(i);
    setTimeout(() => document.getElementById("fx-tab-" + i)?.focus(), 0);
  };

  return (
    <section id="industries" className="fx-sec fx-navy" aria-labelledby="fx-ind-h">
      <div className="fx-wrap">
        <div className="fx-sh fx-rv">
          <h2 id="fx-ind-h" className="fx-h2">Your industry keeps score its own way. So do we.</h2>
          <p className="fx-lead">The same close, tuned to the metrics your investors, partners and lenders actually ask about.</p>
        </div>
        <div className="fx-tabs-w">
          <div className="fx-tabs" role="tablist" aria-label="Choose an industry" onKeyDown={tabKey}>
            <span className="fx-tab-ind" aria-hidden="true" style={{ transform: `translateX(${ind * 100}%)` }} />
            {INDS.map((x, i) => (
              <button
                key={x.tab}
                type="button"
                role="tab"
                id={"fx-tab-" + i}
                aria-selected={i === ind}
                aria-controls="fx-ind-panel"
                tabIndex={i === ind ? 0 : -1}
                className={"fx-tab " + (i === ind ? "is-on" : "")}
                onClick={() => pickInd(i)}
              >
                {x.tab}
              </button>
            ))}
          </div>
        </div>

        <div id="fx-ind-panel" role="tabpanel" aria-labelledby={"fx-tab-" + ind} className={"fx-ind-g " + (fading ? "is-f" : "")}>
          <div className="fx-ind-copy">
            <span className="fx-chip" style={css("background: rgba(255,255,255,.1); color: #E4ECF4; height: 30px")}>
              <Ico d={data.ico} className="fx-i fx-i-s" />
              {data.n}
            </span>
            <h3>{data.h}</h3>
            <p>{data.p}</p>
            <ul className="fx-ind-li">
              {data.li.map((b) => (
                <li key={b}>
                  <Ico d={I.check} className="fx-i fx-i-s" />
                  {b}
                </li>
              ))}
            </ul>
            <a className="fx-btn fx-btn-w fx-mag" href={data.href} target="_blank" rel="noopener" style={css("margin-top: 8px")}>
              {data.cta}
              <Arrow />
            </a>
          </div>

          <div className="fx-ind-card">
            <div style={css("display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap")}>
              <span style={css("display: flex; align-items: center; gap: 10px; font: 600 15px/20px Inter, sans-serif")}>
                <span className="fx-dash-mark" aria-hidden="true">Fx</span>
                {data.dash}
              </span>
              <span className="fx-cap">Illustrative data</span>
            </div>
            <div className="fx-kpis" ref={kpiRef}>
              {kpis.map((k, j) => (
                <div key={j} className="fx-kpi">
                  <span className="fx-cap" style={css("color: #475467")}>{k.l}</span>
                  <span className="fx-kpi-v">{k.val}</span>
                  <span className="fx-kpi-d" style={{ color: k.dc }}>{k.d}</span>
                </div>
              ))}
            </div>

            {ind === 0 && (
              <div key="i0">
                <div className="fx-cap" style={css("margin-bottom: 6px; color: #475467")}>MRR, last 6 months</div>
                <div className="fx-bars" style={css("height: 150px")}>
                  {SAAS_BARS.map((h, i) => (
                    <span key={i} className={i === SAAS_BARS.length - 1 ? "is-hi" : ""} style={{ height: h + "%", animationDelay: fd(i, 0, 60) }} />
                  ))}
                </div>
                <div style={css("display: flex; justify-content: space-between; font-size: 11px; color: #475467; padding: 6px 12px 0")}>
                  <span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span>
                </div>
              </div>
            )}

            {ind === 1 && (
              <div className="fx-tbl" key="i1">
                <div className="fx-tbl-r fx-tbl-h"><span>White-label client</span><span>Close</span><span>Reviewed</span><span>Status</span></div>
                {CPA_ROWS.map((r, i) => (
                  <div key={r.n} className="fx-tbl-r" style={{ animationDelay: fd(i, 0, 70) }}>
                    <span style={css("font-weight: 500")}>{r.n}</span>
                    <span>{r.c}</span>
                    <span>{r.r}</span>
                    <span><span className={"fx-chip " + r.cc} style={css("height: 22px")}>{r.s}</span></span>
                  </div>
                ))}
              </div>
            )}

            {ind === 2 && (
              <div className="fx-tbl" key="i2">
                <div className="fx-tbl-r fx-tbl-h"><span>Property</span><span>Revenue</span><span>Expenses</span><span>NOI</span></div>
                {RE_ROWS.map((r, i) => (
                  <div key={r.n} className="fx-tbl-r" style={{ animationDelay: fd(i, 0, 70) }}>
                    <span style={css("font-weight: 500")}>{r.n}</span>
                    <span>{r.rv}</span>
                    <span>{r.ex}</span>
                    <span style={css("font-weight: 600; color: #117A5F")}>{r.noi}</span>
                  </div>
                ))}
              </div>
            )}

            {ind === 3 && (
              <div key="i3" style={css("display: flex; flex-direction: column; gap: 14px; padding: 16px; border: 1px solid #EEF1F4; border-radius: 14px")}>
                <div className="fx-cap" style={css("color: #475467")}>Revenue by clinic, November</div>
                {VET_ROWS.map((r, i) => (
                  <div key={r.n} className="fx-hbar">
                    <span style={css("width: 92px; flex: none")}>{r.n}</span>
                    <span className="fx-hbar-t"><span style={{ width: r.w, animationDelay: fd(i, 0, 80) }} /></span>
                    <span style={css("width: 64px; text-align: right; font-weight: 600; font-variant-numeric: tabular-nums")}>{r.v}</span>
                  </div>
                ))}
              </div>
            )}

            {ind === 4 && (
              <div key="i4" style={css("display: flex; flex-direction: column; gap: 16px; padding: 16px; border: 1px solid #EEF1F4; border-radius: 14px")}>
                <div className="fx-cap" style={css("color: #475467")}>Payer mix by collections</div>
                <div className="fx-stack">
                  {PAYER.map((p, i) => (
                    <span key={p.n} style={{ width: p.w, background: p.c, animationDelay: fd(i, 0, 80) }} />
                  ))}
                </div>
                <div className="fx-leg">
                  {PAYER.map((p) => (
                    <div key={p.n}>
                      <i style={{ background: p.c }} />
                      {p.n}
                      <strong style={css("margin-left: auto; font-variant-numeric: tabular-nums")}>{p.w}</strong>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
