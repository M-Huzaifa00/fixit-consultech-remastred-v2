"use client";

import { RES } from "../data";
import { Ico, css } from "../ui";

export function Resources() {
  return (
    <section id="resources" className="fx-sec" aria-labelledby="fx-res-h">
      <div className="fx-wrap">
        <div className="fx-sh fx-sh-row">
          <div className="fx-rv" style={css("display: flex; flex-direction: column; gap: 16px")}>
            <h2 id="fx-res-h" className="fx-h2">Guides from our accountants</h2>
            <span className="fx-tbd" style={css("align-self: flex-start")}>Placeholder titles: swap in the 3 latest posts</span>
          </div>
          <a className="fx-more fx-rv" href="https://fixitconsultech.com/blog" target="_blank" rel="noopener">All resources</a>
        </div>
        <div className="fx-res-g">
          {RES.map((r, i) => (
            <a
              key={r.h}
              className="fx-card fx-spot fx-lift fx-res fx-rv"
              href="https://fixitconsultech.com/blog"
              target="_blank"
              rel="noopener"
              style={{ ["--d" as string]: i }}
            >
              <div className="fx-res-art" aria-hidden="true" style={{ background: r.bg }}>
                <div style={css("width: 70%; background: #FFFFFF; border-radius: 14px; box-shadow: 0 16px 32px -12px rgba(13,33,56,.25); padding: 14px; display: flex; flex-direction: column; gap: 8px")}>
                  <div style={css("display: flex; align-items: center; gap: 8px")}>
                    <span className="fx-ico" style={css("width: 28px; height: 28px; border-radius: 8px")}>
                      <Ico d={r.ico} className="fx-i fx-i-s" />
                    </span>
                    <span style={css("height: 8px; width: 60%; border-radius: 4px; background: #E4E7EC")} />
                  </div>
                  {r.lines.map((w, j) => (
                    <div key={j} style={css("display: flex; align-items: center; gap: 8px")}>
                      <span className="fx-dot" style={{ background: r.dot }} />
                      <span style={{ height: 6, width: w, borderRadius: 3, background: "#EEF1F4" }} />
                    </div>
                  ))}
                </div>
              </div>
              <div className="fx-res-b">
                <div style={css("display: flex; align-items: center; gap: 10px")}>
                  <span className="fx-chip fx-chip-b">{r.cat}</span>
                  <span className="fx-cap">{r.t}</span>
                </div>
                <h3>{r.h}</h3>
                <span className="fx-more" style={css("margin-top: auto")}>Read article</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
