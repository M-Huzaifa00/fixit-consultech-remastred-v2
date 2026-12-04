"use client";

import { memo, useState } from "react";
import { I, P } from "../data";
import { MegaMenus, type MegaKey } from "../MegaMenus";
import { Arrow, Ico, useFx } from "../ui";

/* Scrolled state (.is-s) and the progress line (--prog) are written by the motion engine
   (components/fixit/engine.ts) straight to the DOM; only the menus live in React state. */
export const Header = memo(function Header({ drawerOpen }: { drawerOpen: boolean }) {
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
        <a href="#top" className="fx-logo" aria-label="FixIT Consul-Tech, back to top">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={P.logoWhite} alt="FixIT Consul-Tech" width={104} height={36} />
        </a>
        <nav className="fx-nav" aria-label="Main">
          <ul className="fx-nav-ul">
            <li><a className="fx-nl" href="#why" onMouseEnter={closeMenu}>Why FixIT</a></li>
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
            <li><a className="fx-nl" href="#customers" onMouseEnter={closeMenu}>Customers</a></li>
            <li><a className="fx-nl" href="#pricing" onMouseEnter={closeMenu}>Pricing</a></li>
            <li><a className="fx-nl" href="#resources" onMouseEnter={closeMenu}>Resources</a></li>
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

      <MegaMenus menu={menu} onHome onOpen={setMenu} onClose={() => setMenu(null)} onPickInd={pickInd} />
      <span className="fx-prog" data-progress aria-hidden="true" />
    </header>
  );
});
