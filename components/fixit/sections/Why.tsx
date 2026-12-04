"use client";

import { useState } from "react";
import { ACL, I, SCALE_SVCS, STACK } from "../data";
import { Ico, Stars, css } from "../ui";

export function Why() {
  const [team, setTeam] = useState(12);
  const teamLbl = team <= 2 ? "2 founders" : team + " people";
  const scale = SCALE_SVCS.map((x) => ({ ...x, on: team >= x.at }));
  const scaleOn = scale.filter((x) => x.on).length;

  return (
    <section id="why" className="fx-sec" aria-labelledby="fx-why-h">
      <div className="fx-wrap">
        <div className="fx-sh fx-rv">
          <h2 id="fx-why-h" className="fx-h2">Why teams choose FixIT</h2>
          <p className="fx-lead">Four promises, and what each one looks like in practice.</p>
        </div>
        <div className="fx-why">
          <article className="fx-card fx-spot fx-lift fx-w fx-w-tech fx-rv">
            <span className="fx-ico"><Ico d={I.zap} /></span>
            <div className="fx-tile-h">
              <h3 className="fx-h3">Tech-enabled</h3>
              <p className="fx-tile-p">Your stack connected, synced and watched — so the numbers are current when you need them.</p>
            </div>
            <div className="fx-stack-l">
              {STACK.map((s) => (
                <div key={s.n} className="fx-row" style={css("animation: none")}>
                  <span className="fx-int-m" style={{ background: s.bg, width: 28, height: 28, fontSize: 11 }}>{s.m}</span>
                  <span className="fx-row-n">{s.n}</span>
                  <span className="fx-chip fx-chip-ok" style={css("height: 22px")}>
                    <span className="fx-dot" />
                    {s.s}
                  </span>
                </div>
              ))}
            </div>
            <p className="fx-cap">Illustrative</p>
          </article>

          <article className="fx-card fx-lift fx-w fx-w-sec fx-rv" style={css("--d: 1")}>
            <svg className="fx-lockart" viewBox="0 0 280 280" aria-hidden="true">
              <circle cx="140" cy="140" r="138" fill="none" stroke="rgba(143,193,234,.18)" />
              <circle cx="140" cy="140" r="104" fill="none" stroke="rgba(143,193,234,.3)" strokeDasharray="3 7" />
              <circle cx="140" cy="140" r="70" fill="rgba(143,193,234,.08)" stroke="rgba(143,193,234,.3)" />
              <rect x="116" y="134" width="48" height="38" rx="8" fill="none" stroke="#8FC1EA" strokeWidth="3" />
              <path d="M126 134v-10a14 14 0 0128 0v10" fill="none" stroke="#8FC1EA" strokeWidth="3" />
              <circle cx="140" cy="152" r="4" fill="#8FC1EA" />
            </svg>
            <span className="fx-ico" style={css("background: rgba(255,255,255,.1); color: #8FC1EA; position: relative")}>
              <Ico d={I.lock} />
            </span>
            <div className="fx-tile-h" style={css("position: relative; max-width: 420px")}>
              <h3 className="fx-h3">Secure by default</h3>
              <p className="fx-tile-p">Access is granted by role, so every person sees exactly what they need — and nothing else.</p>
            </div>
            <div className="fx-acl">
              <div className="fx-acl-r" style={css("font-size: 11px; color: #C9D4E0")}>
                <span>Role</span><span>Can see</span><span>On</span>
              </div>
              {ACL.map((a) => (
                <div key={a.r} className="fx-acl-r">
                  <strong>{a.r}</strong>
                  <span>{a.s}</span>
                  <span className={"fx-tog " + (a.on ? "is-on" : "")} role="img" aria-label={a.on ? "Access on" : "Access off"} />
                </div>
              ))}
            </div>
            <span className="fx-tbd fx-tbd-d" style={css("position: relative; align-self: flex-start")}>
              Confirm: encryption, MFA &amp; compliance details
            </span>
          </article>

          <article className="fx-card fx-spot fx-lift fx-w fx-w-scale fx-rv">
            <span className="fx-ico"><Ico d={I.users} /></span>
            <div className="fx-tile-h">
              <h3 className="fx-h3">Scales with you</h3>
              <p className="fx-tile-p">Drag to your team size and watch the service grow with you. Same people, wider scope.</p>
            </div>
            <div>
              <div className="fx-est-v">
                <label htmlFor="fx-team" className="fx-lbl">Team size</label>
                <span style={css("font: 700 24px/30px 'Inter Tight', Inter, sans-serif; color: #0D2138")}>{teamLbl}</span>
              </div>
              <input
                id="fx-team"
                className="fx-range"
                type="range"
                min={2}
                max={100}
                step={1}
                value={team}
                onChange={(e) => setTeam(Number(e.target.value))}
                aria-valuetext={teamLbl}
              />
              <div className="fx-ticks"><span>2 founders</span><span>25</span><span>50</span><span>100 people</span></div>
            </div>
            <div className="fx-scale-chips" aria-live="polite">
              {scale.map((s) => (
                <div key={s.n} className={"fx-sc " + (s.on ? "is-on" : "")}>
                  <span className="fx-sc-i">{s.on && <Ico d={I.check} />}</span>
                  {s.n}
                </div>
              ))}
            </div>
            <p className="fx-small">
              <strong style={css("color: #101828")}>{scaleOn} of 9</strong> services active at this size
            </p>
          </article>

          <article className="fx-card fx-spot fx-lift fx-w fx-w-top fx-rv" style={css("--d: 1")}>
            <span className="fx-ico"><Ico d={I.star} /></span>
            <div className="fx-tile-h">
              <h3 className="fx-h3">Top-rated</h3>
              <p className="fx-tile-p">Rated by the businesses we work for — not by us.</p>
            </div>
            <div style={css("display: flex; align-items: flex-end; gap: 16px")}>
              <span className="fx-50">5.0</span>
              <Stars size={22} style={css("padding-bottom: 10px")} role="img" aria-label="5 out of 5 stars" />
            </div>
            <div className="fx-rate">
              <span style={css("font-weight: 600")}>Capterra</span>
              <span style={css("display: flex; align-items: center; gap: 8px; font-weight: 600")}>5.0<Stars aria-hidden="true" /></span>
            </div>
            <div className="fx-rate">
              <span style={css("font-weight: 600")}>GetApp</span>
              <span style={css("display: flex; align-items: center; gap: 8px; font-weight: 600")}>5.0<Stars aria-hidden="true" /></span>
            </div>
            <p className="fx-small">Behind it: 1000+ businesses served since 2016.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
