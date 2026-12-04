"use client";

import { I, STAGES } from "../data";
import { Arrow, Ico } from "../ui";

// Cards stick under the header and stack on top of each other as you scroll (pure CSS: .fx-stage).
export function Stages() {
  return (
    <section id="stages" className="fx-sec fx-grey" aria-labelledby="fx-stg-h">
      <div className="fx-wrap">
        <div className="fx-sh fx-rv">
          <h2 id="fx-stg-h" className="fx-h2">From first SAFE to multi-entity. Same team.</h2>
          <p className="fx-lead">One partner from pre-seed to exit — the scope grows, your accountants don’t change.</p>
        </div>
        <div className="fx-stack-cards">
          {STAGES.map((sg, i) => (
            <article key={sg.t} className={"fx-card fx-spot fx-stage " + sg.theme} style={{ ["--i" as string]: i }}>
              <div className="fx-stage-l">
                <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                  <span className="fx-chip fx-chip-b">{sg.tag}</span>
                </div>
                <h3 className="fx-stage-t">{sg.t}</h3>
                <p className="fx-stage-p">{sg.p}</p>
                <a className="fx-btn fx-btn-p fx-mag" href="#pricing" style={{ marginTop: "auto" }}>
                  {sg.cta}
                  <Arrow />
                </a>
              </div>
              <div className="fx-stage-r">
                <ul>
                  {sg.li.map((b) => (
                    <li key={b}>
                      <Ico d={I.check} className="fx-i fx-i-s" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
