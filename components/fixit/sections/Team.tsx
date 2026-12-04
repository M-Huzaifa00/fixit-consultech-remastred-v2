"use client";

import { useEffect, useRef } from "react";
import { CITIES, P, TEAM } from "../data";
import { css } from "../ui";

/* eslint-disable @next/next/no-img-element */
/* Local times are written straight into the city cards every 30s (they depend on the visitor's
   clock, so they are filled in on the client). Nothing re-renders. */
function tick(box: HTMLElement | null) {
  if (!box) return;
  const now = new Date();
  box.querySelectorAll<HTMLElement>("[data-clock-tz]").forEach((card) => {
    const tz = card.dataset.clockTz!;
    let time = "--:--";
    let hr = 12;
    try {
      time = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: tz }).format(now);
      hr = Number(new Intl.DateTimeFormat("en-US", { hour: "numeric", hourCycle: "h23", timeZone: tz }).format(now));
    } catch {}
    const on = hr >= 8 && hr < 19;
    const t = card.querySelector("[data-clock-time]")?.firstChild;
    if (t) t.nodeValue = time;
    const st = card.querySelector("[data-clock-state]")?.lastChild;
    if (st) st.nodeValue = on ? "Working hours" : "After hours";
    card.querySelector("[data-clock-dot]")?.classList.toggle("is-off", !on);
  });
}

export function Team() {
  const cityRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    tick(cityRef.current);
    const id = setInterval(() => tick(cityRef.current), 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="team" className="fx-sec fx-soft" aria-labelledby="fx-team-h">
      <div className="fx-wrap">
        <div className="fx-sh fx-rv">
          <h2 id="fx-team-h" className="fx-h2">Real people on your books. With names and faces.</h2>
          <p className="fx-lead">Every client gets a dedicated pod — led by the people below and backed by 250+ finance experts.</p>
        </div>
        <div className="fx-team-g">
          {TEAM.map((m, i) => (
            <article key={m.n} className="fx-tm fx-rv" style={{ ["--d" as string]: i }}>
              <div className="fx-tm-ph">
                <img src={P[m.k]} alt={`${m.n}, ${m.r}, FixIT Consul-Tech`} loading="lazy" decoding="async" />
                <span className="fx-pod"><span className="fx-dot" />Your dedicated pod</span>
              </div>
              <div className="fx-tm-b">
                <h3 className="fx-h4">{m.n}</h3>
                <p className="fx-tm-r">{m.r}</p>
                <p className="fx-tm-l">{m.l}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="fx-city fx-rv" ref={cityRef}>
          <div className="fx-city-l">
            <svg className="fx-city-orb" viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r="18" fill="none" stroke="#8FC1EA" strokeWidth="2" />
              <path d="M32 50h36M50 32c6 5 8 11 8 18s-2 13-8 18c-6-5-8-11-8-18s2-13 8-18z" fill="none" stroke="#8FC1EA" strokeWidth="1.6" />
              <g>
                <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(143,193,234,.35)" strokeDasharray="2 5" />
                <circle className="fx-glowdot" cx="50" cy="10" r="4" fill="#5FD3AE" />
                <circle cx="90" cy="50" r="4" fill="#8FC1EA" />
                <circle cx="50" cy="90" r="4" fill="#5FD3AE" />
                <circle cx="10" cy="50" r="4" fill="#8FC1EA" />
              </g>
            </svg>
            <p>Someone on your books in every timezone.</p>
            <span className="fx-tbd fx-tbd-d" style={css("align-self: flex-start")}>Confirm before publishing</span>
          </div>
          {CITIES.map((c) => (
            <div key={c.c} className="fx-city-c" data-clock-tz={c.tz}>
              <span style={css("font-weight: 600; font-size: 15px; line-height: 22px")}>{c.c}</span>
              <span className="fx-cap" style={css("color: #475467")}>{c.r}</span>
              <span className="fx-city-t" style={css("margin-top: 8px")} data-clock-time>{"--:--"}</span>
              <span className="fx-city-s" data-clock-state><span className="fx-dot" data-clock-dot />{"Working hours"}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
