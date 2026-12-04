"use client";

import Link from "next/link";
import { useState } from "react";
import { I, P, PHONE, PHONE_HREF } from "../data";
import { Ico, css } from "../ui";
import { useMotionPaused } from "@/lib/motion";

/* eslint-disable @next/next/no-img-element */
/* Shared by the homepage and the Careers page. Off the homepage, section links go back to "/#…". */
export function Footer({ onHome = true, current }: { onHome?: boolean; current?: "careers" }) {
  const home = onHome ? "" : "/";
  const [nl, setNl] = useState(false);
  const { paused, togglePaused } = useMotionPaused();
  return (
    <footer className="fx-foot" data-loop-zone>
      <div className="fx-wrap">
        <div className="fx-foot-g">
          <div className="fx-foot-brand" style={css("display: flex; flex-direction: column; gap: 16px")}>
            <img src={P.logoWhite} alt="FixIT Consul-Tech" width={138} height={48} style={css("display: block; height: 40px; width: auto; align-self: flex-start")} />
            <p style={css("font-size: 15px; line-height: 24px; max-width: 300px")}>
              Bookkeeping, tax and CFO services — one team for all your accounting needs, since 2016.
            </p>
            <a href={PHONE_HREF} style={css("display: flex; align-items: center; gap: 8px")}>
              <Ico d={I.phone} className="fx-i fx-i-s" />
              {PHONE}
            </a>
            <a href="mailto:sales@fixitconsultech.com" style={css("display: flex; align-items: center; gap: 8px")}>
              <Ico d={I.mail} className="fx-i fx-i-s" />
              sales@fixitconsultech.com
            </a>
            <div className="fx-soc">
              <a href="#top">LinkedIn</a>
              <a href="#top">Facebook</a>
              <a href="#top">Instagram</a>
              <a href="#top">X</a>
            </div>
          </div>
          <nav aria-label="Company">
            <h2 className="fx-fh">Company</h2>
            <ul>
              <li><Link href={home + "#why"}>Why FixIT</Link></li>
              <li><Link href={home + "#team"}>Our team</Link></li>
              <li><Link href={home + "#customers"}>Customers</Link></li>
              <li><Link href={home + "#pricing"}>Pricing</Link></li>
              <li><Link href={home + "#resources"}>Resources</Link></li>
              <li><Link href="/careers" aria-current={current === "careers" ? "page" : undefined}>Careers</Link></li>
            </ul>
          </nav>
          <nav aria-label="Services">
            <h2 className="fx-fh">Services</h2>
            <ul>
              <li><Link href="/services/bookkeeping-reporting">Bookkeeping &amp; Reporting</Link></li>
              <li><Link href="/services/cfo-advisory">CFO &amp; Advisory</Link></li>
              <li><Link href="/services/tax-preparation-filing">Tax Preparation &amp; Filing</Link></li>
              <li><Link href="/services/systems-cloud-setup">Systems &amp; Cloud Setup</Link></li>
            </ul>
          </nav>
          <nav aria-label="Industries">
            <h2 className="fx-fh">Industries</h2>
            <ul>
              <li><Link href={home + "#industries"}>SaaS &amp; Tech</Link></li>
              <li><Link href={home + "#industries"}>CPA firms</Link></li>
              <li><Link href={home + "#industries"}>Real Estate</Link></li>
              <li><Link href={home + "#industries"}>Veterinary Practices</Link></li>
              <li><Link href={home + "#industries"}>Healthcare</Link></li>
            </ul>
          </nav>
          <div className="fx-foot-nl">
            <h2 className="fx-fh">Locations</h2>
            <ul style={css("margin-bottom: 28px")}>
              <li>Miami Lakes, FL</li>
              <li>Houston, TX</li>
              <li>Vancouver, CA</li>
              <li>Islamabad, PK</li>
            </ul>
            <h2 className="fx-fh">Newsletter</h2>
            {!nl ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setNl(true);
                }}
                style={css("display: flex; flex-direction: column; gap: 8px")}
              >
                <label htmlFor="fx-nl" style={css("font-size: 14px; line-height: 20px")}>Monthly notes on close, tax and cash. No fluff.</label>
                <div className="fx-in-row">
                  <input
                    id="fx-nl"
                    className="fx-input"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    required
                    style={css("background: rgba(255,255,255,.06); border-color: rgba(201,212,224,.3); color: #FFFFFF")}
                  />
                  <button type="submit" className="fx-btn fx-btn-w" style={css("height: 48px")}>Subscribe</button>
                </div>
              </form>
            ) : (
              <p style={css("display: flex; align-items: center; gap: 8px; color: #5FD3AE; font-weight: 600")}>
                <Ico d={I.check} className="fx-i fx-i-s" />
                You’re subscribed. Thanks!
              </p>
            )}
          </div>
        </div>
        <div className="fx-legal">
          <span>© 2026 FixIT Consul-Tech. All rights reserved.</span>
          <nav aria-label="Legal">
            <a href="#top">Privacy policy</a>
            <a href="#top">Terms of service</a>
            <a href="#top">Cookie settings</a>
            <button type="button" className="fx-motion-t" aria-pressed={paused} onClick={togglePaused}>
              {paused ? "Play motion" : "Pause motion"}
            </button>
            <a className="fx-top" href="#top">Back to top ↑</a>
          </nav>
        </div>
        <div className="fx-bigmark" aria-hidden="true">FixIT Consul-Tech</div>
      </div>
    </footer>
  );
}
