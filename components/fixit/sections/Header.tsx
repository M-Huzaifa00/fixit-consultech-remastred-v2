"use client";

import Link from "next/link";
import { memo, useState } from "react";
import { I, P } from "../data";
import { MegaMenus, type MegaKey } from "../MegaMenus";
import { Arrow, Ico, useFx } from "../ui";

/* Scrolled state (.is-s) and the progress line (--prog) are written by the motion engine
   (components/fixit/engine.ts) straight to the DOM; only the menus live in React state. */
/* Shared by the homepage and the Careers page. Off the homepage (onHome={false}) the logo and
   section links go back to "/" and "/#…". */
export const Header = memo(function Header({ drawerOpen, onHome = true }: { drawerOpen: boolean; onHome?: boolean }) {
  const home = onHome ? "" : "/";
  const { openForm, openDrawer, pickInd } = useFx();
  const [menu, setMenu] = useState<MegaKey>(null);

  const closeMenu = () => setMenu((m) => (m ? null : m));
  const openSvc = () => setMenu("svc");
  const openInd = () => setMenu("ind");
  const svcCls = menu === "svc" ? "is-o" : "";
  const indCls = menu === "ind" ? "is-o" : "";
  const form = () => {
    setMenu(null);
    openForm("");
  };

  return (
    <header
      className="fx-hdr"
      data-header
      onMouseLeave={closeMenu}
      onKeyDown={(e) => {
        if (e.key === "Escape") setMenu(null);
      }}
    >
      <div className="fx-wrap fx-hdr-in">
        <Link href={onHome ? "#top" : "/"} className="fx-logo" aria-label={onHome ? "FixIT Consul-Tech, back to top" : "FixIT Consul-Tech home"}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={P.logoWhite} alt="FixIT Consul-Tech" width={104} height={36} />
        </Link>
        <nav className="fx-nav" aria-label="Main">
          <ul className="fx-nav-ul">
            <li><Link className="fx-nl" href={home + "#why"} onMouseEnter={closeMenu}>Why FixIT</Link></li>
            <li>
              <button
                type="button"
                className={"fx-nl " + svcCls}
                aria-expanded={menu === "svc"}
                aria-controls="fx-mega-svc"
                onClick={() => setMenu((m) => (m === "svc" ? null : "svc"))}
                onMouseEnter={openSvc}
              >
                Services
                <Ico d={I.chev} className="fx-i fx-chev" />
              </button>
            </li>
            <li>
              <button
                type="button"
                className={"fx-nl " + indCls}
                aria-expanded={menu === "ind"}
                aria-controls="fx-mega-ind"
                onClick={() => setMenu((m) => (m === "ind" ? null : "ind"))}
                onMouseEnter={openInd}
              >
                Industries
                <Ico d={I.chev} className="fx-i fx-chev" />
              </button>
            </li>
            <li><Link className="fx-nl" href={home + "#customers"} onMouseEnter={closeMenu}>Customers</Link></li>
            <li><Link className="fx-nl" href={home + "#pricing"} onMouseEnter={closeMenu}>Pricing</Link></li>
            <li><Link className="fx-nl" href={home + "#resources"} onMouseEnter={closeMenu}>Resources</Link></li>
          </ul>
        </nav>
        <div className="fx-hdr-r">
          <a className="fx-tl" href="#signin">Sign in</a>
          <button type="button" className="fx-tl" onClick={form}>Contact sales</button>
          <button type="button" className="fx-btn fx-btn-p fx-btn-sm fx-mag" onClick={form}>
            Schedule a call
            <Arrow />
          </button>
          <button
            type="button"
            className="fx-burger"
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            onClick={() => {
              setMenu(null);
              openDrawer();
            }}
          >
            <Ico d={I.menu} />
          </button>
        </div>
      </div>

      <MegaMenus menu={menu} onHome={onHome} onOpen={setMenu} onClose={() => setMenu(null)} onPickInd={pickInd} />
      <span className="fx-prog" data-progress aria-hidden="true" />
    </header>
  );
});
