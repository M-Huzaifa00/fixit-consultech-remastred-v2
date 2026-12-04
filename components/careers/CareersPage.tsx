"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { memo, useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { FAQ, HIRING_ORG, HQ_NOTE, OFFICE_HOURS, READY, ROLES, STEPS, WORK, type Line } from "@/content/careers";
import { useMotionPaused } from "@/lib/motion";
import { CITIES, I, P, PHONE, PHONE_HREF, TEAM } from "../fixit/data";
import { startHomeMotion } from "../fixit/engine";
import { industryStore } from "../fixit/industryStore";
import { openConsultation } from "@/lib/consultStore";
import { MobileDrawer } from "../fixit/Overlays";
import { Footer } from "../fixit/sections/Footer";
import { Header } from "../fixit/sections/Header";
import { FxContext, Ico, type FxCtx } from "../fixit/ui";
import { Faq } from "../services/Faq";
import { ApplyModal } from "./ApplyModal";

const v = (o: Record<string, string | number>) => o as CSSProperties;

const IC = {
  brief: "M3 8h18v12H3zM8 8V5h8v3M3 13h18",
  cap: "M2 9l10-5 10 5-10 5L2 9zM6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6",
  pin: "M12 21s-7-6.2-7-11.5A7 7 0 0119 9.5C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 100-5 2.5 2.5 0 000 5z",
  upload: "M12 16V4M7 9l5-5 5 5M4 20h16",
  clock: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2",
  tag: "M3 12V4h8l10 10-8 8L3 12zM7.5 7.5h.01",
  star: I.star,
  book: I.book,
  card: I.card,
  file: I.file,
  receipt: I.receipt,
  trend: I.trend,
  cloud: I.cloud,
} as const;

function Svg({ d, s }: { d: string; s?: boolean }) {
  return <Ico d={d} className={s ? "sv-i sv-i-s" : "sv-i"} />;
}
const Arrow = () => <Ico d={I.arrow} className="sv-i sv-i-s sv-arr" />;

/* A line of copy, or a dashed placeholder for something the client still has to confirm. */
function L({ x }: { x: Line }) {
  return typeof x === "string" ? <>{x}</> : <span className="sv-tbd">{x.tbd}</span>;
}
function Lines({ xs }: { xs: Line[] }) {
  return (
    <>
      {xs.map((x, i) => (
        <span key={i}>
          {i > 0 && " "}
          <L x={x} />
        </span>
      ))}
    </>
  );
}

type Act = (i: number) => void;

/* ------------------------------------------------------------------ hero */

const Hero = memo(function Hero({ jump }: { jump: Act }) {
  const { paused, togglePaused } = useMotionPaused();
  const [seg, setSeg] = useState(0);
  return (
    <section className="sv-hero" aria-labelledby="cr-h1">
      <div className="sv-wrap sv-hero-g">
        <div className="sv-hero-c">
          <nav className="sv-crumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Company</span>
            <span aria-hidden="true">/</span>
            <span aria-current="page" style={{ color: "#FFFFFF" }}>Careers</span>
          </nav>
          <h1 id="cr-h1" className="sv-h1">
            <span className="sv-ln"><span>Grow your career</span></span>
            <span className="sv-ln"><span>in accounting.</span></span>
          </h1>
          <p className="sv-sub">Work alongside accounting, bookkeeping, tax and finance professionals on the books of more than 1,000 businesses.</p>
          <div className="sv-btns">
            <a className="sv-btn sv-btn-p fx-mag" style={{ height: 52, fontSize: 16 }} href="#roles">
              See open roles
              <Arrow />
            </a>
            <a className="sv-btn sv-btn-g" style={{ height: 52, fontSize: 16 }} href="#apply">How applying works</a>
          </div>
          <div className="sv-pod">
            <div className="sv-avs">
              {TEAM.map((t) => (
                <img key={t.k} src={P[t.k]} alt="" width={36} height={36} />
              ))}
            </div>
            <span><strong>Learn from the team</strong> that runs FixIT</span>
          </div>
        </div>

        <figure className="sv-vis cr-vis" data-parallax data-loop-zone>
          <div className="sv-halo" aria-hidden="true" />
          {/* The glow filter sits on a still layer that only fades; the rotating layers carry no filter. */}
          <div className="sv-ring cr-ring" aria-hidden="true">
            <svg viewBox="0 0 560 560">
              <circle cx="280" cy="280" r="270" fill="none" stroke="#8FC1EA" strokeOpacity="0.16" />
              <circle cx="280" cy="280" r="226" fill="none" stroke="#8FC1EA" strokeOpacity="0.3" strokeWidth="1.5" />
            </svg>
            <div className="fx-hl fx-hl-breathe">
              <svg className="fx-glow-ring" viewBox="0 0 560 560">
                <circle cx="280" cy="280" r="226" fill="none" stroke="#8FC1EA" strokeWidth="2" />
              </svg>
            </div>
            <div className="fx-hl fx-hl-arc">
              <svg viewBox="0 0 560 560">
                <circle cx="280" cy="280" r="226" fill="none" stroke="#FFFFFF" strokeOpacity="0.9" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="260 1160" />
              </svg>
            </div>
            <div className="fx-hl fx-hl-slow">
              <svg viewBox="0 0 560 560">
                <circle cx="280" cy="10" r="10" fill="#8FC1EA" opacity="0.2" />
                <circle cx="280" cy="10" r="4.5" fill="#8FC1EA" />
              </svg>
            </div>
            <div className="fx-hl fx-hl-slow2">
              <svg viewBox="0 0 560 560">
                <circle cx="506" cy="280" r="3.5" fill="#5FD3AE" />
              </svg>
            </div>
          </div>

          <div className="sv-panel">
            <div className="sv-panel-h">
              <div>
                <div className="sv-panel-t">Open roles</div>
                <div className="sv-cap">Tell us where you are to see your match</div>
              </div>
              <span className="sv-chip sv-ok">
                <span className="fx-dot fx-dot-p" />
                Hiring now
              </span>
            </div>
            <div className="cr-board">
              <div className="cr-seg" role="group" aria-label="Where you are now" style={v({ "--i": seg })}>
                <span className="cr-seg-ind" aria-hidden="true" />
                {ROLES.map((r, i) => (
                  <button key={r.id} type="button" aria-pressed={seg === i} onClick={() => setSeg(i)}>
                    {r.matchLabel}
                  </button>
                ))}
              </div>
              {ROLES.map((r, i) => (
                <a
                  key={r.id}
                  className={"cr-row " + (seg === i ? "is-match" : "")}
                  href={"#role-" + r.id}
                  onClick={(e) => {
                    e.preventDefault();
                    jump(i);
                  }}
                >
                  <span className="sv-ico" style={{ width: 40, height: 40, flex: "none" }}>
                    <Svg d={IC[r.icon]} s />
                  </span>
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <span className="cr-row-t">
                      {r.title}
                      <span className="sv-chip sv-b cr-match" style={{ height: 22 }}>Your match</span>
                    </span>
                    <span className="cr-row-m" style={{ display: "block" }}>
                      {r.category}, {r.location}
                    </span>
                    <span className="cr-reqs">
                      {r.board.reqs.map((q) => (
                        <span key={q} className="cr-req">{q}</span>
                      ))}
                    </span>
                  </span>
                  <span className="cr-go" aria-hidden="true">
                    <Svg d={I.arrow} s />
                  </span>
                </a>
              ))}
              <div className="cr-foot">
                <span>Apply with one short form and your CV</span>
                <span className="sv-chip sv-b">{ROLES.length} open</span>
              </div>
            </div>
          </div>

          <div className="fx-par cr-fl cr-fl1" style={v({ "--k": 14 })} aria-hidden="true">
            <div className="fx-float" style={{ animationDelay: "-2s" }}>
              <div className="cr-card">
                <span className="sv-ico" style={{ width: 36, height: 36 }}>
                  <Svg d={I.users} s />
                </span>
                <span><strong>250+</strong>finance experts</span>
              </div>
            </div>
          </div>
          <div className="fx-par cr-fl cr-fl2" style={v({ "--k": -10 })} aria-hidden="true">
            <div className="fx-float" style={{ animationDelay: "-5s" }}>
              <div className="cr-card">
                <span className="sv-ico" style={{ width: 36, height: 36, background: "#E7F6F1", color: "#117A5F" }}>
                  <Svg d={IC.pin} s />
                </span>
                <span><strong>4 offices</strong>US, Canada, Pakistan</span>
              </div>
            </div>
          </div>

          <figcaption className="sv-illus">
            Open roles, live from this page
            <button type="button" className="sv-pause" data-pause-motion aria-pressed={paused} onClick={togglePaused}>
              {paused ? "Play motion" : "Pause motion"}
            </button>
          </figcaption>
        </figure>
      </div>
    </section>
  );
});

/* ------------------------------------------------------------------ proof */

const Proof = memo(function Proof() {
  return (
    <section className="sv-proof" aria-label="FixIT at a glance">
      <div className="sv-wrap sv-proof-g" data-countup-group>
        <div className="sv-proof-i">
          <span className="sv-proof-n" data-countup="1000" data-suffix="+">1000+</span>
          <span className="sv-proof-l">businesses served</span>
        </div>
        <div className="sv-proof-i">
          <span className="sv-proof-n" data-countup="250" data-suffix="+">250+</span>
          <span className="sv-proof-l">finance experts</span>
        </div>
        <div className="sv-proof-i">
          <span className="sv-proof-n" data-countup="4" data-suffix=" offices">4 offices</span>
          <span className="sv-proof-l">across the US, Canada and Pakistan</span>
        </div>
      </div>
    </section>
  );
});

/* ------------------------------------------------------------------ roles */

const Roles = memo(function Roles({ open, toggle, apply }: { open: number; toggle: Act; apply: Act }) {
  return (
    <section id="roles" className="sv-sec sv-grey" aria-labelledby="cr-roles-h">
      <div className="sv-wrap">
        <div className="sv-head fx-rv">
          <h2 id="cr-roles-h" className="sv-h2">Open roles</h2>
          <p className="sv-lead">Two roles in Accounting &amp; Finance, both based at our Miami Lakes office.</p>
        </div>
        <div className="cr-roles">
          {ROLES.map((r, i) => {
            const isOpen = open === i;
            return (
              <article key={r.id} id={"role-" + r.id} tabIndex={-1} className={"cr-role " + (isOpen ? "is-open" : "")} aria-labelledby={"cr-rt" + i}>
                <div className="cr-role-h">
                  <span className="sv-ico"><Svg d={IC[r.icon]} /></span>
                  <div className="cr-role-tt">
                    <h3 id={"cr-rt" + i}>{r.title}</h3>
                    <div className="cr-chips">
                      <span className="cr-chip"><Svg d={IC.brief} s />{r.category}</span>
                      <span className="cr-chip"><Svg d={IC.pin} s />{r.location}</span>
                      <span className="cr-chip"><Svg d={IC[r.tag.icon]} s />{r.tag.label}</span>
                      {typeof r.employmentType === "string" ? (
                        <span className="cr-chip">{r.employmentType}</span>
                      ) : (
                        <span className="sv-tbd" style={{ alignSelf: "center" }}>{r.employmentType.tbd}</span>
                      )}
                    </div>
                  </div>
                  <div className="cr-role-a">
                    <button type="button" className="sv-btn sv-btn-p fx-mag" onClick={() => apply(i)} aria-label={"Apply for " + r.title}>
                      Apply
                      <Arrow />
                    </button>
                    <button
                      type="button"
                      className="cr-tog"
                      aria-expanded={isOpen}
                      aria-controls={"cr-rb" + i}
                      aria-label={(isOpen ? "Hide" : "Show") + " details for " + r.title}
                      onClick={() => toggle(i)}
                    >
                      <Svg d={I.chev} />
                    </button>
                  </div>
                </div>
                <div className="cr-body" id={"cr-rb" + i} role="region" aria-labelledby={"cr-rt" + i} inert={!isOpen}>
                  <div>
                    <div className="cr-in">
                      <p className="cr-sum">{r.summary}</p>
                      <div className="cr-cols">
                        {(
                          [
                            ["What you’ll do", r.doItems],
                            ["What you’ll bring", r.bring],
                            ["What you’ll get", r.get],
                          ] as const
                        ).map(([h, xs]) => (
                          <div key={h} className="cr-col">
                            <h4>{h}</h4>
                            <ul>
                              {xs.map((x, k) => (
                                <li key={k}>
                                  <Svg d={I.check} s />
                                  <span><L x={x} /></span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
});

/* ------------------------------------------------------------------ the work */

const Work = memo(function Work() {
  return (
    <section className="sv-sec" aria-labelledby="cr-work-h">
      <div className="sv-wrap">
        <div className="sv-head fx-rv">
          <h2 id="cr-work-h" className="sv-h2">The work you’ll learn here.</h2>
          <p className="sv-lead">Real client books for SaaS and tech companies, CPA firms, real estate, veterinary practices and healthcare.</p>
        </div>
        <div className="sv-inc">
          {WORK.map((c, i) => (
            <article key={c.t} className="sv-card fx-rv" style={v({ "--d": i % 3 })}>
              <span className="sv-ico"><Svg d={IC[c.icon]} /></span>
              <h3>{c.t}</h3>
              <p>{c.p}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
});

/* ------------------------------------------------------------------ team */

const Team = memo(function Team() {
  return (
    <section className="sv-sec sv-soft" aria-labelledby="cr-team-h">
      <div className="sv-wrap">
        <div className="sv-head fx-rv">
          <h2 id="cr-team-h" className="sv-h2">Learn from the people who run the work.</h2>
          <p className="sv-lead">Every engagement runs in a pod: an accountant who does the work, a senior reviewer who checks it, and a lead who owns it.</p>
        </div>
        <div className="cr-team">
          {TEAM.map((t, i) => (
            <figure key={t.k} className="cr-mem cr-clip fx-rv" style={v({ "--d": i })}>
              <div className="cr-ph">
                <img src={P[t.k]} alt={t.n + ", " + t.r} width={400} height={500} loading="lazy" decoding="async" />
              </div>
              <figcaption>
                <h3>{t.n}</h3>
                <p>{t.r}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
});

/* ------------------------------------------------------------------ how applying works */

const READY_IC = { upload: IC.upload, clock: IC.clock, tag: IC.tag } as const;

const Apply = memo(function Apply({ apply }: { apply: Act }) {
  return (
    <section id="apply" className="sv-sec" aria-labelledby="cr-st-h" data-steps data-rail="even" data-current="0">
      <div className="sv-wrap sv-steps-g">
        <div className="sv-steps-h">
          <h2 id="cr-st-h" className="sv-h2">How applying works.</h2>
          <p className="sv-lead">One form, one CV, and a clear next step.</p>
          <div className="cr-ready">
            <h3>Have these ready</h3>
            <ul>
              {READY.map((x) => (
                <li key={x.t}>
                  <Svg d={READY_IC[x.icon]} s />
                  {x.t}
                </li>
              ))}
            </ul>
          </div>
          <button type="button" className="sv-btn sv-btn-p fx-mag" style={{ alignSelf: "flex-start" }} onClick={() => apply(0)}>
            Start an application
            <Arrow />
          </button>
        </div>
        <div className="sv-steps-w">
          <div className="sv-rail" aria-hidden="true">
            <span data-rail-fill style={{ transform: "scaleY(0)" }} />
          </div>
          <ol>
            {STEPS.map((st, i) => (
              <li key={st.t} className={"sv-step " + (i === 0 ? "is-on" : "")} data-step={i}>
                <span className="sv-step-n" aria-hidden="true">{i + 1}</span>
                <h3>{st.t}</h3>
                <p><Lines xs={st.p} /></p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
});

/* ------------------------------------------------------------------ offices */

const HOURS = OFFICE_HOURS.from + "-" + OFFICE_HOURS.to;

const Offices = memo(function Offices() {
  return (
    <section className="sv-sec sv-grey" aria-labelledby="cr-off-h">
      <div className="sv-wrap">
        <div className="sv-head fx-rv">
          <h2 id="cr-off-h" className="sv-h2">Four offices, one team.</h2>
          <p className="sv-lead">The time where each office is right now. Between them, someone is almost always at work.</p>
        </div>
        {/* Times are filled in by the motion engine in the browser (every 30 s, paused while the tab
            is hidden); working hours are 9:00 to 18:00 local time, Monday to Friday. */}
        <div className="cr-off">
          {CITIES.map((c, i) => {
            const hq = i === 0;
            return (
              <article
                key={c.c}
                className={"cr-o fx-rv " + (hq ? "is-hq" : "")}
                style={v({ "--d": i })}
                data-clock-tz={c.tz}
                data-clock-hours={HOURS}
                data-clock-days={OFFICE_HOURS.days}
              >
                <div>
                  <h3>{c.c}</h3>
                  <p className="cr-o-c">{c.r.replace(/, CA$/, ", Canada")}</p>
                </div>
                {hq && (
                  <>
                    <p className="cr-o-a">{HIRING_ORG.addressLine}</p>
                    <p className="cr-o-a cr-o-note">{HQ_NOTE}</p>
                  </>
                )}
                <p className="cr-time">
                  <span className="cr-sr">Local time in {c.c}: </span>
                  <span data-clock-time>--:--</span>
                </p>
                <span className="cr-st" data-clock-state>
                  <span className="sv-dot" />
                  Local time
                </span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
});

/* ------------------------------------------------------------------ faq */

const FAQ_ITEMS: { q: string; a: ReactNode }[] = FAQ.map((f) => ({ q: f.q, a: <Lines xs={f.a} /> }));

const Questions = memo(function Questions() {
  return (
    <section className="sv-sec" aria-labelledby="cr-faq-h">
      <div className="sv-wrap">
        <div className="sv-head">
          <h2 id="cr-faq-h" className="sv-h2">Questions about working here</h2>
        </div>
        <Faq items={FAQ_ITEMS} idPrefix="cr-fq" />
      </div>
    </section>
  );
});

/* ------------------------------------------------------------------ closing call */

const Cta = memo(function Cta({ apply }: { apply: Act }) {
  return (
    <section className="sv-cta" aria-labelledby="cr-cta-h">
      <div className="sv-wrap sv-cta-g">
        <div>
          <h2 id="cr-cta-h">Ready to apply?</h2>
          <p>Pick the role that fits where you are. Both take one short form and your CV.</p>
          <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap", marginTop: 28 }}>
            <button type="button" className="sv-btn sv-btn-p fx-mag cr-btn-w" onClick={() => apply(0)}>
              Apply as {ROLES[0].title}
              <Arrow />
            </button>
            <button type="button" className="sv-btn sv-btn-g" onClick={() => apply(1)}>
              Apply for the internship
            </button>
          </div>
        </div>
        <div className="sv-cta-f">
          <p className="sv-lbl" style={{ margin: 0 }}>Questions before you apply?</p>
          <p style={{ fontSize: 15, lineHeight: "23px", color: "#C9D4E0", margin: 0 }}>Call our Miami Lakes office and ask about either role.</p>
          <a className="sv-phone" href={PHONE_HREF}>
            <Svg d={I.phone} s />
            {PHONE}
          </a>
        </div>
      </div>
    </section>
  );
});

/* ------------------------------------------------------------------ page */

export default function CareersPage() {
  const [modal, setModal] = useState<null | { k: "apply"; role: number }>(null);
  const [drawer, setDrawer] = useState(false);
  const [open, setOpen] = useState(0);
  const { paused } = useMotionPaused();
  const rootRef = useRef<HTMLDivElement>(null);
  const returnTo = useRef<HTMLElement | null>(null);

  const remember = () => {
    returnTo.current = document.activeElement as HTMLElement | null;
  };
  const close = useCallback(() => {
    setModal(null);
    const r = returnTo.current;
    if (r && r.focus) setTimeout(() => r.focus(), 0);
  }, []);

  const openForm = useCallback(() => openConsultation(), []);
  const openDrawer = useCallback(() => setDrawer(true), []);
  const ctx = useMemo<FxCtx>(() => ({ openForm, openDrawer, pickInd: industryStore.preset }), [openForm, openDrawer]);

  const apply = useCallback((i: number) => {
    remember();
    setModal({ k: "apply", role: i });
  }, []);
  const toggle = useCallback((i: number) => setOpen((cur) => (cur === i ? -1 : i)), []);
  /* Board row → open that role's card and bring it into view. */
  const jump = useCallback((i: number) => {
    setOpen(i);
    const el = document.getElementById("role-" + ROLES[i].id);
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    requestAnimationFrame(() => {
      el.focus({ preventScroll: true });
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    });
  }, []);

  useEffect(() => {
    if (!rootRef.current) return;
    return startHomeMotion(rootRef.current);
  }, []);

  return (
    <FxContext.Provider value={ctx}>
      <div ref={rootRef} className={"fx-root sv-root cr-page " + (paused ? "fx-still" : "")}>
        {modal?.k === "apply" && <ApplyModal roleIndex={modal.role} onClose={close} />}
        {drawer && (
          <MobileDrawer
            onHome={false}
            current="careers"
            onClose={() => setDrawer(false)}
            onForm={() => {
              setDrawer(false);
              openForm();
            }}
            onPickInd={(i) => {
              setDrawer(false);
              industryStore.preset(i);
            }}
            onRoles={() => setDrawer(false)}
          />
        )}

        <div className="fx" id="top">
          <a className="fx-skip" href="#main">
            Skip to content
          </a>
          <Header drawerOpen={drawer} onHome={false} />
          <main id="main" tabIndex={-1} className="sv">
            <Hero jump={jump} />
            <Proof />
            <Roles open={open} toggle={toggle} apply={apply} />
            <Work />
            <Team />
            <Apply apply={apply} />
            <Offices />
            <Questions />
            <Cta apply={apply} />
          </main>
          <Footer onHome={false} current="careers" />
        </div>
      </div>
    </FxContext.Provider>
  );
}
