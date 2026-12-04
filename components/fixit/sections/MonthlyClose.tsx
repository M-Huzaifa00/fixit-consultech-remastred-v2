"use client";

import { useRef } from "react";
import { ACTS, AGENDA, CATS, FEEDS, I, P, REPORTS, REVIEW, STEPS } from "../data";
import { applyStep } from "../engine";
import { Ico, css } from "../ui";

/* eslint-disable @next/next/no-img-element */
const fd = (i: number, base: number, gap: number) => base + i * gap + "ms";

/* The first paint shows step 3, as in the design. After that the motion engine picks the step
   whose top has crossed the middle of the viewport and calls applyStep(), which toggles classes,
   the hidden panes and the activity feed directly. This component renders once and never again. */
const INIT = 2;
const ACT_AGO = ["Just now", "2h ago", "Yesterday"];

export function MonthlyClose() {
  const secRef = useRef<HTMLElement>(null);
  const step = INIT;
  const steps = STEPS.map((x, i) => ({
    ...x,
    no: i + 1,
    cls: i < step ? "is-done" : i === step ? "is-on" : "",
  }));
  const pane = (i: number) => ({ "data-pane": "", hidden: i !== step });

  return (
    <section id="how" ref={secRef} className="fx-sec fx-soft" aria-labelledby="fx-how-h" data-steps data-current={INIT} data-loop-zone>
      <div className="fx-wrap">
        <div className="fx-sh fx-rv">
          <h2 id="fx-how-h" className="fx-h2">The monthly close, visualized.</h2>
          <p className="fx-lead">
            Most firms send a spreadsheet when it’s done. You see the work while it happens — every feed, every match, every review — and a person behind each step.
          </p>
        </div>
        <div className="fx-close-g">
          <div className="fx-close-v">
            <div className="fx-dash">
              <div className="fx-dash-top">
                <span className="fx-dash-mark" aria-hidden="true">Fx</span>
                <span style={css("font: 600 14px/20px Inter, sans-serif; color: #101828")}>November close</span>
                <span className="fx-chip fx-chip-b" style={css("height: 24px")} data-step-label>{"Step " + (step + 1) + " of 6"}</span>
                <span className="fx-dash-pod" style={css("margin-left: auto; display: flex; align-items: center; gap: 8px; font-size: 12px; color: #475467")}>
                  <span className="fx-avs">
                    <img src={P.waqas} alt="" width={26} height={26} loading="lazy" decoding="async" style={css("width: 26px; height: 26px; margin-left: 0")} />
                    <img src={P.saad} alt="" width={26} height={26} loading="lazy" decoding="async" style={css("width: 26px; height: 26px; margin-left: -8px")} />
                  </span>
                  Your pod
                </span>
              </div>
              <div className="fx-dash-b">
                <div className="fx-dash-side" aria-hidden="true">
                  {steps.map((s) => (
                    <div key={s.short} className={"fx-ds " + s.cls} data-side-step>
                      <span className="fx-ds-i"><Ico d={I.check} /></span>
                      {s.short}
                    </div>
                  ))}
                </div>
                <div className="fx-dash-main" aria-live="polite">
                  {(
                    <div className="fx-pane" {...pane(0)}>
                      <div className="fx-pane-h">
                        <div>
                          <div className="fx-pane-t">Syncing feeds</div>
                          <div className="fx-small">412 new transactions from 4 sources</div>
                        </div>
                        <span className="fx-chip fx-chip-ok"><span className="fx-dot fx-dot-p" />Live</span>
                      </div>
                      {FEEDS.map((f, i) => (
                        <div key={f.n} className="fx-row" style={{ animationDelay: fd(i, 0, 140) }}>
                          <span className="fx-ico" style={css("width: 32px; height: 32px; border-radius: 9px")}>
                            <Ico d={f.ico} className="fx-i fx-i-s" />
                          </span>
                          <span className="fx-row-n">
                            {f.n}
                            <br />
                            <span className="fx-row-s">{f.s}</span>
                          </span>
                          <span className="fx-mini-bar"><span style={{ animationDelay: fd(i, 0, 140) }} /></span>
                          <span className="fx-chip fx-chip-ok fx-pop" style={{ animationDelay: fd(i, 900, 140) }}>Synced</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {(
                    <div className="fx-pane" {...pane(1)}>
                      <div className="fx-pane-h">
                        <div>
                          <div className="fx-pane-t">Categorizing</div>
                          <div className="fx-small">Coded to your chart of accounts</div>
                        </div>
                        <span className="fx-chip fx-chip-b">398 / 412</span>
                      </div>
                      {CATS.map((c, i) => (
                        <div key={c.n} className="fx-row" style={{ animationDelay: fd(i, 0, 90) }}>
                          <span className="fx-row-n">{c.n}</span>
                          <span className="fx-amt">{c.a}</span>
                          <span className="fx-chip fx-chip-b fx-pop" style={{ animationDelay: fd(i, 350, 140), minWidth: 112, justifyContent: "center" }}>
                            {c.c}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {(
                    <div className="fx-pane" {...pane(2)}>
                      <div className="fx-pane-h">
                        <div>
                          <div className="fx-pane-t">Reconciling the operating account</div>
                          <div className="fx-small">Matched to the November statement</div>
                        </div>
                      </div>
                      <div className="fx-recon">
                        <div><div className="fx-cap">Bank statement</div><div className="fx-big">$248,310.42</div></div>
                        <div><div className="fx-cap">Ledger balance</div><div className="fx-big">$248,310.42</div></div>
                      </div>
                      <div>
                        <div style={css("display: flex; justify-content: space-between; font-size: 13px; color: #475467; margin-bottom: 8px")}>
                          <span>Transactions matched</span>
                          <span style={css("font-weight: 600; color: #101828")}>1,284 / 1,284</span>
                        </div>
                        <div className="fx-bar fx-bar-ok"><span style={css("width: 100%; animation-delay: 100ms")} /></div>
                      </div>
                      <div className="fx-okbar fx-pop" style={css("animation-delay: 900ms")}>
                        <span style={css("display: flex; align-items: center; gap: 10px")}>
                          <Ico d={I.check} />
                          Difference
                        </span>
                        <span>$0.00</span>
                      </div>
                    </div>
                  )}

                  {(
                    <div className="fx-pane" {...pane(3)}>
                      <div className="fx-pane-h">
                        <div>
                          <div className="fx-pane-t">CPA review</div>
                          <div className="fx-small">Checked before anything reaches you</div>
                        </div>
                      </div>
                      <div className="fx-row">
                        <img src={P.waqas} alt="" width={40} height={40} loading="lazy" decoding="async" style={css("width: 40px; height: 40px; border-radius: 999px; object-fit: cover; object-position: 50% 16%")} />
                        <span className="fx-row-n">
                          Waqas
                          <br />
                          <span className="fx-row-s">Head of Accounting &amp; Finance, reviewing now</span>
                        </span>
                        <span className="fx-chip fx-chip-b">
                          <span className="fx-dot fx-dot-p" style={css("background: #2174BA")} />
                          In review
                        </span>
                      </div>
                      {REVIEW.map((r, i) => (
                        <div key={r.n} className="fx-row" style={{ animationDelay: fd(i, 100, 110) }}>
                          <span
                            className="fx-ds-i"
                            style={r.ok ? css("background:#159875;border-color:#159875;color:#FFFFFF") : css("border-color:#2174BA")}
                          >
                            {r.ok && <Ico d={I.check} style={css("width: 12px; height: 12px; stroke-width: 2.6")} />}
                          </span>
                          <span className="fx-row-n">{r.n}</span>
                          <span className="fx-cap">{r.s}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {(
                    <div className="fx-pane" {...pane(4)}>
                      <div className="fx-pane-h">
                        <div>
                          <div className="fx-pane-t">Reports delivered</div>
                          <div className="fx-small">With notes on what changed and why</div>
                        </div>
                        <span className="fx-chip fx-chip-ok">Delivered</span>
                      </div>
                      <div className="fx-rep-g">
                        {REPORTS.map((r, i) => (
                          <div key={r.n} className="fx-rep" style={{ animationDelay: fd(i, 0, 120) }}>
                            <span className="fx-ico" style={css("width: 32px; height: 32px; border-radius: 9px")}>
                              <Ico d={I.file} className="fx-i fx-i-s" />
                            </span>
                            <span style={css("font-weight: 600; font-size: 14px; line-height: 20px")}>{r.n}</span>
                            <span className="fx-cap">{r.s}</span>
                          </div>
                        ))}
                      </div>
                      <div>
                        <div className="fx-cap" style={css("margin-bottom: 6px")}>Revenue vs. expenses, last 6 months</div>
                        <div className="fx-bars" aria-hidden="true">
                          <span style={css("height: 46%; animation-delay: 0ms")} />
                          <span className="is-hi" style={css("height: 58%; animation-delay: 60ms")} />
                          <span style={css("height: 50%; animation-delay: 120ms")} />
                          <span className="is-hi" style={css("height: 66%; animation-delay: 180ms")} />
                          <span style={css("height: 54%; animation-delay: 240ms")} />
                          <span className="is-hi" style={css("height: 78%; animation-delay: 300ms")} />
                          <span style={css("height: 58%; animation-delay: 360ms")} />
                          <span className="is-hi" style={css("height: 88%; animation-delay: 420ms")} />
                        </div>
                      </div>
                    </div>
                  )}

                  {(
                    <div className="fx-pane" {...pane(5)}>
                      <div className="fx-pane-h">
                        <div>
                          <div className="fx-pane-t">CFO call</div>
                          <div className="fx-small">Thursday at 10:00 AM, 30 minutes</div>
                        </div>
                        <span className="fx-chip fx-chip-b">Booked</span>
                      </div>
                      <div className="fx-row">
                        <img src={P.asad} alt="" width={44} height={44} loading="lazy" decoding="async" style={css("width: 44px; height: 44px; border-radius: 999px; object-fit: cover; object-position: 50% 16%")} />
                        <span className="fx-row-n">
                          Asad Khan
                          <br />
                          <span className="fx-row-s">CEO &amp; Founder, your advisor this month</span>
                        </span>
                        <span className="fx-chip fx-chip-ok">
                          <Ico d={I.video} className="fx-i fx-i-s" />
                          Video
                        </span>
                      </div>
                      <div className="fx-cap" style={css("margin-top: 4px")}>Agenda</div>
                      {AGENDA.map((a, i) => (
                        <div key={a} className="fx-row" style={{ animationDelay: fd(i, 150, 110) }}>
                          <span className="fx-chip fx-chip-g" style={css("width: 26px; padding: 0; justify-content: center")}>{i + 1}</span>
                          <span className="fx-row-n">{a}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <div className="fx-dash-foot">
                <span>Close progress</span>
                <span className="fx-bar"><span data-close-fill style={{ width: "100%", clipPath: `inset(0 ${100 - Math.round(((step + 1) / 6) * 100)}% 0 0 round 999px)` }} /></span>
                <span style={css("font-weight: 600; color: #101828")} data-close-pct>{Math.round(((step + 1) / 6) * 100) + "%"}</span>
                <span style={css("color: #667085")}>Illustrative UI</span>
              </div>
            </div>

            <div className="fx-act" aria-live="polite">
              <div className="fx-act-h">
                <span style={css("font: 600 14px/20px Inter, sans-serif; color: #101828")}>Your pod, live</span>
                <span className="fx-chip fx-chip-ok" style={css("height: 22px")}><span className="fx-dot fx-dot-p" />Live</span>
              </div>
              {ACTS.map((a, i) => {
                const k = step - i;
                const show = k >= 0 && k < 3;
                return (
                <div key={a.t} className={"fx-act-r " + (k > 0 ? "is-old" : "")} data-activity={i} hidden={!show} style={{ order: show ? k + 1 : undefined }}>
                  {a.k ? (
                    <img src={P[a.k]} alt="" width={32} height={32} loading="lazy" decoding="async" />
                  ) : (
                    <span className="fx-act-sys"><Ico d={I.sync} className="fx-i fx-i-s" /></span>
                  )}
                  <span className="fx-act-t"><strong>{a.who}</strong> {a.t}</span>
                  <span className="fx-cap" style={css("white-space: nowrap")} data-ago>{show ? ACT_AGO[k] : ""}</span>
                </div>
                );
              })}
            </div>
          </div>

          <div className="fx-steps-w">
            <div className="fx-rail" aria-hidden="true"><span data-rail-fill style={{ transform: `scaleY(${((step + 0.35) / 5.35).toFixed(4)})` }} /></div>
            <ol className="fx-steps">
              {steps.map((s, i) => (
                <li key={s.short} className={"fx-step " + s.cls} data-step={i}>
                  <button type="button" className="fx-step-b" onClick={() => applyStep(secRef.current, i)} aria-current={i === step ? "step" : "false"}>
                    <span className="fx-step-n" aria-hidden="true"><span className="fx-sn-num">{s.no}</span><Ico d={I.check} className="fx-i fx-sn-i" /></span>
                    <span>
                      <span className="fx-step-k">{s.who}</span>
                      <span className="fx-step-t">{s.t}</span>
                    </span>
                  </button>
                  <p className="fx-step-d">{s.d}</p>
                  <div className="fx-step-tags">
                    {s.tags.map((tg) => (
                      <span key={tg} className="fx-chip" style={css("background: #FFFFFF; color: #344054; border: 1px solid #D6E7F5")}>{tg}</span>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
