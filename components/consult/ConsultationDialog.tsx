"use client";

/* The one "Schedule a free consultation" dialog for the whole site: three steps (about you, your
   business, what you need) and a sent state. Mounted once in the root layout; any button opens it
   with openConsultation() from lib/consultStore.

   All three steps stay mounted (inactive ones are display:none), so typed values survive Back and
   Next. Timers and pointer effects write to the DOM directly and never set React state. */

/* eslint-disable @next/next/no-img-element */
import { startTransition, useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type FormEvent, type MouseEvent, type PointerEvent } from "react";
import {
  CONTACT,
  MESSAGE_MAX,
  SERVICES,
  SIZES,
  SOFTWARE,
  STEP_FIELDS,
  TURNOVERS,
  readConsultForm,
  validateStep,
  type ConsultErrors,
  type ConsultField,
} from "@/lib/consultation";
import { consultStore } from "@/lib/consultStore";
import { dialogKeyDown } from "@/lib/dialog";
import { useMotionPaused } from "@/lib/motion";
import { track } from "@/lib/track";
import { I, P, PHONE, PHONE_HREF } from "../fixit/data";

const STEPS = ["About you", "Your business", "What you need"];
const HEADS = ["First, who should we talk to?", "Tell us about your business.", "What can we help with?"];
const SUBS = ["We’ll use this to set up your call.", "So the right people join your call.", "Pick everything that applies. You can change it on the call."];
/* [CONFIRM] office hours: 9:00 to 18:00 on weekdays, Miami Lakes time. */
const OFFICE = { tz: "America/New_York", from: 9, to: 18 };

/* id of the element that gets focus when a field has an error */
const FOCUS_ID: Record<ConsultField, string> = {
  name: "cs-name",
  email: "cs-email",
  company: "cs-company",
  size: "cs-size-0",
  turnover: "cs-turn-0",
  services: "cs-svc-0",
};

function Svg({ d, className = "cs-i", style }: { d: string; className?: string; style?: CSSProperties }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" style={style}>
      <path d={d} />
    </svg>
  );
}
const Tick = () => (
  <span className="cs-tick">
    <Svg d={I.check} />
  </span>
);
const OkMark = () => <Svg d={I.check} className="cs-ok" />;

function officeNow() {
  const now = new Date();
  try {
    const time = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: OFFICE.tz }).format(now);
    const hr = Number(new Intl.DateTimeFormat("en-US", { hour: "numeric", hourCycle: "h23", timeZone: OFFICE.tz }).format(now));
    const day = new Intl.DateTimeFormat("en-US", { weekday: "short", timeZone: OFFICE.tz }).format(now);
    return { time, open: hr >= OFFICE.from && hr < OFFICE.to && day !== "Sat" && day !== "Sun" };
  } catch {
    return { time: "--:--", open: false };
  }
}

/* Mounted once in the root layout. Renders nothing until a button opens the dialog. */
export function ConsultationRoot() {
  const s = useSyncExternalStore(consultStore.subscribe, consultStore.get, () => null);
  if (!s) return null;
  return <ConsultationDialog key={s.id} email={s.email} service={s.service} source={s.source} />;
}

type Done = { first: string; email: string; company: string; services: string; turnover: string };

function ConsultationDialog({ email, service, source }: { email?: string; service?: string; source: string }) {
  const [step, setStep] = useState(0);
  const [back, setBack] = useState(false);
  const [errors, setErrors] = useState<ConsultErrors>({});
  const [sending, setSending] = useState(false);
  const [netErr, setNetErr] = useState(false);
  const [done, setDone] = useState<Done | null>(null);
  const [office] = useState(officeNow);
  const { paused } = useMotionPaused();
  /* Opening renders only the side panel and step 1, so the first frame stays short; the hidden
     steps follow in a low-priority render that React splits up. They are never unmounted, so
     values typed in them survive Back and Next. */
  const [all, setAll] = useState(false);
  useEffect(() => startTransition(() => setAll(true)), []);

  const rootRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const timeRef = useRef<HTMLElement>(null);
  const stateRef = useRef<HTMLSpanElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const firstFocus = useRef(true);

  const close = () => consultStore.close();

  /* Focus the current step's heading and scroll the body back to the top. */
  useEffect(() => {
    const h = document.getElementById(done ? "cs-hd" : "cs-h" + step);
    h?.focus({ preventScroll: true });
    if (bodyRef.current) bodyRef.current.scrollTop = 0;
    if (!done) track("consultation_step_view", { step: step + 1 });
    firstFocus.current = false;
  }, [step, done]);

  /* Live office time: written straight to the DOM every 30 s, skipped while the tab is hidden.
     The loops pause while the tab is hidden too (.cs-tab-off). */
  useEffect(() => {
    const tick = () => {
      if (document.hidden) return;
      const o = officeNow();
      if (timeRef.current && timeRef.current.firstChild) timeRef.current.firstChild.nodeValue = o.time;
      if (stateRef.current && stateRef.current.firstChild) stateRef.current.firstChild.nodeValue = o.open ? "open now" : "after hours";
      dotRef.current?.classList.toggle("is-off", !o.open);
    };
    const id = window.setInterval(tick, 30000);
    const onVis = () => {
      rootRef.current?.classList.toggle("cs-tab-off", document.hidden);
      tick();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  const shake = () => {
    const b = btnRef.current;
    if (!b || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    b.classList.remove("cs-shake");
    void b.offsetWidth; // restart the animation
    b.classList.add("cs-shake");
  };

  const goTo = (i: number) => {
    setBack(i < step);
    setErrors({});
    setNetErr(false);
    setStep(i);
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending || done) return;
    const form = e.currentTarget;
    const v = readConsultForm(form);
    const errs = validateStep(step, v);
    const first = STEP_FIELDS[step].find((k) => errs[k]);
    if (first) {
      setErrors(errs);
      shake();
      track("consultation_error", { step: step + 1 });
      requestAnimationFrame(() => document.getElementById(FOCUS_ID[first])?.focus());
      return;
    }
    if (step < 2) return goTo(step + 1);

    setSending(true);
    setNetErr(false);
    const fd = new FormData(form);
    try {
      const res = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...v, company_url: String(fd.get("company_url") ?? ""), source, openedFrom: service || "" }),
      });
      if (!res.ok) throw new Error(String(res.status));
      track("consultation_submit", { services: v.services.length });
      setDone({ first: v.name.trim().split(/\s+/)[0], email: v.email.trim(), company: v.company.trim(), services: v.services.join(", "), turnover: v.turnover });
    } catch {
      setNetErr(true);
      track("consultation_error", { step: 3, network: true });
    } finally {
      setSending(false);
    }
  };

  /* An error clears as soon as its field changes. */
  const onField = (e: FormEvent<HTMLFormElement>) => {
    const t = e.target as HTMLInputElement;
    if (t.name === "message" && countRef.current?.firstChild) countRef.current.firstChild.nodeValue = String(t.value.length);
    const k = t.name as ConsultField;
    if (errors[k]) setErrors(({ [k]: _drop, ...rest }) => rest);
  };

  /* Magnetic primary button (up to 6px), mouse only. */
  const mag = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse") return;
    const b = e.currentTarget;
    const r = b.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
    const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    b.style.setProperty("--tx", (Math.max(-1, Math.min(1, dx)) * 6).toFixed(1) + "px");
    b.style.setProperty("--ty", (Math.max(-1, Math.min(1, dy)) * 4).toFixed(1) + "px");
  };
  const unmag = (e: PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.style.setProperty("--tx", "0px");
    e.currentTarget.style.setProperty("--ty", "0px");
  };

  const bgClose = (e: MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) close();
  };

  /* aria for a text field: invalid / described only after a failed Continue */
  const fa = (k: ConsultField) => ({
    "aria-invalid": errors[k] ? (true as const) : undefined,
    "aria-describedby": errors[k] ? "cs-e-" + k : undefined,
  });
  const Err = ({ k }: { k: ConsultField }) =>
    errors[k] ? (
      <p className="cs-err" id={"cs-e-" + k}>
        {errors[k]}
      </p>
    ) : null;
  const groupErr = (k: ConsultField) => (errors[k] ? { "aria-describedby": "cs-e-" + k, "aria-invalid": true as const } : {});

  const stepCls = (i: number) => "cs-step " + (step === i && !done ? "is-on " + (back ? "is-back" : "") : "");

  return (
    <div ref={rootRef} className={"cs-root " + (paused ? "cs-still" : "")}>
      <div className="cs-scrim" onClick={bgClose} onKeyDown={(e) => dialogKeyDown(e, ".cs-dlg", close)}>
        <div className="cs-dlg" role="dialog" aria-modal="true" aria-labelledby="cs-title" aria-describedby="cs-lede">
          {/* ------------------------------------------------ side panel */}
          <aside className="cs-side">
            <div className="cs-orb" aria-hidden="true">
              <div className="cs-halo" />
              <div>
                <svg viewBox="0 0 440 440">
                  <circle cx="220" cy="220" r="180" fill="none" stroke="#8FC1EA" strokeOpacity=".3" strokeWidth="1.5" />
                  <circle cx="220" cy="220" r="210" fill="none" stroke="#8FC1EA" strokeOpacity=".14" strokeDasharray="2 9" />
                </svg>
              </div>
              <div className="cs-spin">
                <svg viewBox="0 0 440 440">
                  <circle cx="220" cy="220" r="180" fill="none" stroke="#FFFFFF" strokeOpacity=".85" strokeWidth="3" strokeLinecap="round" strokeDasharray="190 941" />
                </svg>
              </div>
              <div className="cs-spin-s">
                <svg viewBox="0 0 440 440">
                  <circle cx="220" cy="10" r="4" fill="#8FC1EA" />
                  <circle cx="430" cy="220" r="3" fill="#5FD3AE" />
                </svg>
              </div>
            </div>
            <img className="cs-logo" src={P.logoWhite} alt="FixIT Consul-Tech" width={92} height={32} />
            <button type="button" className="cs-x cs-x-m" aria-label="Close" onClick={close}>
              <Svg d={I.close} />
            </button>
            <div className="cs-intro">
              <h2 id="cs-title">
                <span><span>Schedule a free</span></span>
                <span><span>consultation.</span></span>
              </h2>
              <p className="cs-lede" id="cs-lede">
                Tell us where your books are, what you use and what you need next. It takes about two minutes.
              </p>
            </div>
            <ul className="cs-gets">
              <li>
                <span className="cs-gi"><Svg d={I.users} className="cs-i cs-i-s" /></span>
                <span>A free consultation with the people who’d do the work</span>
              </li>
              <li>
                <span className="cs-gi"><Svg d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zM12 15a3 3 0 100-6 3 3 0 000 6z" className="cs-i cs-i-s" /></span>
                <span>A look at where your books are today and what you use</span>
              </li>
              <li>
                <span className="cs-gi"><Svg d={I.check} className="cs-i cs-i-s" /></span>
                <span>Clear next steps for your business, with no obligation</span>
              </li>
            </ul>
            <figure className="cs-quote">
              <div className="cs-stars">
                {[0, 1, 2, 3, 4].map((i) => (
                  <svg key={i} viewBox="0 0 24 24" aria-hidden="true"><path d={I.star} /></svg>
                ))}
                <span>5.0 on Capterra and GetApp</span>
              </div>
              <blockquote>“I had a fantastic experience with Asad and the FixIT Consul-Tech team…”</blockquote>
              <figcaption className="cs-who">
                <span className="cs-ini" aria-hidden="true">OL</span>
                <span><b>Olena Lisiana</b>Director Finance, Cast AI</span>
              </figcaption>
            </figure>
            <div className="cs-side-f">
              <span className="cs-live">
                <span ref={dotRef} className={"cs-dot " + (office.open ? "" : "is-off")} />
                <span>
                  Miami Lakes office: <b ref={timeRef}>{office.time}</b>, <span ref={stateRef}>{office.open ? "open now" : "after hours"}</span>{" "}
                  <span className="cs-tbd cs-tbd-d">Confirm office hours</span>
                </span>
              </span>
              <a className="cs-call" href={PHONE_HREF}>
                <Svg d={I.phone} className="cs-i cs-i-s" />
                Prefer to talk now? {PHONE}
              </a>
            </div>
          </aside>

          {/* ------------------------------------------------ form */}
          <form ref={formRef} className="cs-main" noValidate onSubmit={submit} onInput={onField} onChange={onField} aria-busy={sending}>
            <div className="cs-top">
              <div className="cs-top-r">
                <p className="cs-kick" aria-live="polite">
                  {done ? (
                    <b>All done</b>
                  ) : (
                    <>
                      Step {step + 1} of 3 · <b>{STEPS[step]}</b>
                    </>
                  )}
                </p>
                <button type="button" className="cs-x" aria-label="Close" onClick={close}>
                  <Svg d={I.close} />
                </button>
              </div>
              {!done && (
                <nav className="cs-prog" aria-label="Form progress">
                  {STEPS.map((l, i) => (
                    <button
                      key={l}
                      type="button"
                      className={"cs-pg " + (i < step ? "is-done" : i === step ? "is-on" : "")}
                      disabled={i >= step}
                      aria-current={i === step ? "step" : undefined}
                      onClick={() => goTo(i)}
                    >
                      <span className="cs-bar"><span /></span>
                      <span>
                        {i < step && <span className="cs-sr">Back to </span>}
                        {l}
                        {i < step && <span className="cs-sr"> (done)</span>}
                      </span>
                    </button>
                  ))}
                </nav>
              )}
            </div>

            <div className="cs-body" ref={bodyRef}>
              {/* Spam trap: people never see or reach it; submissions that fill it are dropped. */}
              <div className="cs-hp" aria-hidden="true">
                <label htmlFor="cs-company-url">Company URL</label>
                <input id="cs-company-url" type="text" name="company_url" tabIndex={-1} autoComplete="off" />
              </div>

              {/* step 1 */}
              <div className={stepCls(0)} role="group" aria-labelledby="cs-h0">
                <h3 id="cs-h0" tabIndex={-1}>{HEADS[0]}</h3>
                <p className="cs-sub">{SUBS[0]}</p>
                <div className="cs-grid">
                  <div className="cs-f">
                    <label className="cs-lbl" htmlFor="cs-name">Full name</label>
                    <div className="cs-inw">
                      <input id="cs-name" name="name" className="cs-in" type="text" autoComplete="name" placeholder="Jane Smith" aria-required="true" {...fa("name")} />
                      <OkMark />
                    </div>
                    <Err k="name" />
                  </div>
                  <div className="cs-f">
                    <label className="cs-lbl" htmlFor="cs-email">Work email</label>
                    <div className="cs-inw">
                      <input id="cs-email" name="email" className="cs-in" type="email" autoComplete="email" placeholder="you@company.com" aria-required="true" defaultValue={email} {...fa("email")} />
                      <OkMark />
                    </div>
                    <Err k="email" />
                  </div>
                  <div className="cs-f">
                    <label className="cs-lbl" htmlFor="cs-phone">
                      Phone <span className="cs-opt">(optional)</span>
                    </label>
                    <div className="cs-inw">
                      <input id="cs-phone" name="phone" className="cs-in" type="tel" autoComplete="tel" placeholder="(555) 123-4567" />
                      <OkMark />
                    </div>
                  </div>
                  <fieldset className="cs-f">
                    <legend className="cs-lbl">Best way to reach you</legend>
                    <div className="cs-seg">
                      {CONTACT.map((c, i) => (
                        <label key={c} className="cs-chip">
                          <input type="radio" name="preferredContact" value={c} defaultChecked={i === 0} />
                          <span>{c}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                </div>
              </div>

              {/* Steps 2 and 3 start hidden; they mount just after the dialog opens (see "all"). */}
              {(all || step > 0) && (
                <>
              {/* step 2 */}
              <div className={stepCls(1)} role="group" aria-labelledby="cs-h1">
                <h3 id="cs-h1" tabIndex={-1}>{HEADS[1]}</h3>
                <p className="cs-sub">{SUBS[1]}</p>
                <div className="cs-grid">
                  <div className="cs-f">
                    <label className="cs-lbl" htmlFor="cs-company">Company name</label>
                    <div className="cs-inw">
                      <input id="cs-company" name="company" className="cs-in" type="text" autoComplete="organization" placeholder="Acme Inc." aria-required="true" {...fa("company")} />
                      <OkMark />
                    </div>
                    <Err k="company" />
                  </div>
                  <div className="cs-f">
                    <label className="cs-lbl" htmlFor="cs-web">
                      Website <span className="cs-opt">(optional)</span>
                    </label>
                    <div className="cs-inw">
                      <input id="cs-web" name="website" className="cs-in" type="text" inputMode="url" autoComplete="url" placeholder="acme.com" />
                      <OkMark />
                    </div>
                  </div>
                  <fieldset className="cs-f cs-w" {...groupErr("size")}>
                    <legend className="cs-lbl">Company size</legend>
                    <div className="cs-chips">
                      {SIZES.map((s, i) => (
                        <label key={s} className="cs-chip">
                          <input id={"cs-size-" + i} type="radio" name="size" value={s} aria-required="true" />
                          <span>{s}</span>
                        </label>
                      ))}
                    </div>
                    <Err k="size" />
                  </fieldset>
                  <fieldset className="cs-f cs-w" {...groupErr("turnover")}>
                    <legend className="cs-lbl">Annual turnover</legend>
                    <div className="cs-cards">
                      {TURNOVERS.map((t, i) => (
                        <label key={t} className="cs-card">
                          <input id={"cs-turn-" + i} type="radio" name="turnover" value={t} aria-required="true" />
                          <span>
                            <span className="cs-num">{t}</span>
                            <small>annual turnover</small>
                            <Tick />
                          </span>
                        </label>
                      ))}
                    </div>
                    <Err k="turnover" />
                  </fieldset>
                </div>
              </div>

              {/* step 3 */}
              <div className={stepCls(2)} role="group" aria-labelledby="cs-h2">
                <h3 id="cs-h2" tabIndex={-1}>{HEADS[2]}</h3>
                <p className="cs-sub">{SUBS[2]}</p>
                <fieldset className="cs-f" {...groupErr("services")}>
                  <legend className="cs-lbl">Services</legend>
                  <div className="cs-cards">
                    {SERVICES.map((s, i) => (
                      <label key={s.t} className="cs-card">
                        <input id={"cs-svc-" + i} type="checkbox" name="services" value={s.t} defaultChecked={s.t === service} />
                        <span>
                          <span className="cs-ci"><Svg d={s.ico} className="cs-i cs-i-s" /></span>
                          <b>{s.t}</b>
                          <small>{s.p}</small>
                          <Tick />
                        </span>
                      </label>
                    ))}
                  </div>
                  <Err k="services" />
                </fieldset>
                <fieldset className="cs-f">
                  <legend className="cs-lbl">
                    Accounting software you use today <span className="cs-opt">(optional)</span>
                  </legend>
                  <div className="cs-chips">
                    {SOFTWARE.map((s) => (
                      <label key={s} className="cs-chip">
                        <input type="radio" name="software" value={s} />
                        <span>{s}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div className="cs-f">
                  <label className="cs-lbl" htmlFor="cs-msg">
                    Anything else we should know? <span className="cs-opt">(optional)</span>
                  </label>
                  <textarea
                    id="cs-msg"
                    name="message"
                    className="cs-in"
                    maxLength={MESSAGE_MAX}
                    placeholder="For example: books are three months behind, or we’re raising in Q2."
                    aria-describedby="cs-msg-h cs-msg-c"
                  />
                  <p className="cs-hint">
                    <span id="cs-msg-h">Helps us prepare for the call.</span>
                    <span id="cs-msg-c" aria-live="polite">
                      <span ref={countRef}>0</span> / {MESSAGE_MAX}
                    </span>
                  </p>
                </div>
              </div>

                </>
              )}

              {/* sent */}
              {done && (
                <div className="cs-done is-on" role="status">
                  <svg className="cs-badge" viewBox="0 0 72 72" aria-hidden="true">
                    <circle cx="36" cy="36" r="33" fill="#E7F6F1" stroke="#159875" strokeWidth="3" pathLength={1} />
                    <path d="M23 37l9 9 17-19" fill="none" stroke="#159875" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" pathLength={1} />
                  </svg>
                  <h3 id="cs-hd" tabIndex={-1}>Consultation requested</h3>
                  <p className="cs-done-p">
                    Thanks, {done.first}. We’ll email <b>{done.email}</b> to book a time that suits you.
                  </p>
                  <dl className="cs-sum">
                    <div><dt>Company</dt><dd>{done.company}</dd></div>
                    <div><dt>Services</dt><dd>{done.services}</dd></div>
                    <div><dt>Annual turnover</dt><dd>{done.turnover}</dd></div>
                  </dl>
                  <div className="cs-next-w">
                    <h4 className="cs-lbl">What happens next</h4>
                    <ol className="cs-next">
                      <li><em aria-hidden="true">1</em><span>We email you to book a time that suits you.</span></li>
                      <li><em aria-hidden="true">2</em><span><span className="cs-tbd">Confirm who joins the call and how long it runs</span></span></li>
                      <li><em aria-hidden="true">3</em><span><span className="cs-tbd">Confirm what the client receives after the call</span></span></li>
                    </ol>
                  </div>
                </div>
              )}
            </div>

            {netErr && (
              <p className="cs-neterr" role="alert">
                We couldn’t send that. Check your connection and try again, or call <a href={PHONE_HREF}>{PHONE}</a>.
              </p>
            )}

            <div className="cs-act">
              <div className="cs-act-l">
                {!done && step > 0 && (
                  <button type="button" className="cs-btn cs-g" onClick={() => goTo(step - 1)}>
                    <Svg d="M19 12H5M11 6l-6 6 6 6" className="cs-i cs-i-s" />
                    Back
                  </button>
                )}
                {!done && step === 0 && (
                  <span className="cs-legal">
                    By continuing you agree to our <span className="cs-tbd">Confirm privacy policy URL</span> privacy policy.
                  </span>
                )}
              </div>
              <div className="cs-act-r">
                {!done ? (
                  <>
                    <span className="cs-kbd" aria-hidden="true"><kbd>Enter</kbd> to continue</span>
                    <button
                      ref={btnRef}
                      type="submit"
                      className="cs-btn cs-p"
                      disabled={sending}
                      onPointerMove={mag}
                      onPointerLeave={unmag}
                      onAnimationEnd={(e) => e.currentTarget.classList.remove("cs-shake")}
                    >
                      {sending ? (
                        <>
                          <span className="cs-spin-i" aria-hidden="true" />
                          Sending…
                        </>
                      ) : (
                        <>
                          {step < 2 ? "Continue" : "Request consultation"}
                          <Svg d={I.arrow} className="cs-i cs-i-s cs-arr" />
                        </>
                      )}
                    </button>
                  </>
                ) : (
                  <>
                    <a className="cs-btn cs-g" href={PHONE_HREF}>Call us</a>
                    <button type="button" className="cs-btn cs-p" onClick={close}>Back to the site</button>
                  </>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
