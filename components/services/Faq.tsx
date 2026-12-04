"use client";

import { useState, type ReactNode } from "react";

/* FAQ accordion shared by the service pages and the Careers page. One item open at a time, the
   first open by default. Answers open with the grid-template-rows 0fr → 1fr technique (no height
   animation); closed answers are inert, so they are skipped by Tab and screen readers. */
export function Faq({ items, idPrefix = "sv-fq" }: { items: { q: string; a: ReactNode }[]; idPrefix?: string }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="sv-faq">
      {items.map((f, i) => (
        <div key={f.q} className={"sv-fq " + (open === i ? "is-open" : "")}>
          <h3 style={{ margin: 0 }}>
            <button
              type="button"
              className="sv-fq-b"
              id={idPrefix + "-b" + i}
              aria-expanded={open === i}
              aria-controls={idPrefix + "-p" + i}
              onClick={() => setOpen((cur) => (cur === i ? -1 : i))}
            >
              <span>{f.q}</span>
              <span className="sv-fq-i" aria-hidden="true">
                <svg className="sv-i sv-i-s" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </button>
          </h3>
          <div className="sv-fq-a" id={idPrefix + "-p" + i} role="region" aria-labelledby={idPrefix + "-b" + i} inert={open !== i}>
            <div>
              <p>{f.a}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
