"use client";

import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FxContext, type FxCtx } from "./ui";
import { useMotionPaused } from "@/lib/motion";
import { startHomeMotion } from "./engine";
import { industryStore } from "./industryStore";
import { openConsultation } from "@/lib/consultStore";
import { MobileDrawer } from "./Overlays";
import { Header } from "./sections/Header";
import { Hero } from "./sections/Hero";
import { Proof } from "./sections/Proof";
import { Manifesto } from "./sections/Manifesto";
import { MonthlyClose } from "./sections/MonthlyClose";
import { Services } from "./sections/Services";
import { Industries } from "./sections/Industries";
import { Stages } from "./sections/Stages";
import { Why } from "./sections/Why";
import { Team } from "./sections/Team";
import { Testimonials } from "./sections/Testimonials";
import { Pricing } from "./sections/Pricing";
import { Resources } from "./sections/Resources";
import { Cta } from "./sections/Cta";
import { Footer } from "./sections/Footer";

/* The sections take no props, so memo keeps them from re-rendering when the modal, the drawer
   or Pause motion changes here. Components that need live state subscribe to it themselves. */
const Body = memo(function Body() {
  return (
    <>
      <main id="main" tabIndex={-1}>
        <Hero />
        <Proof />
        <Manifesto />
        <MonthlyClose />
        <Services />
        <Industries />
        <Stages />
        <Why />
        <Team />
        <Testimonials />
        <Pricing />
        <Resources />
        <Cta />
      </main>
      <Footer />
    </>
  );
});

export default function FixitHome() {
  const [drawer, setDrawer] = useState(false);
  const { paused } = useMotionPaused();
  const rootRef = useRef<HTMLDivElement>(null);

  // A CTA email box passes its value, which prefills Work email in the consultation dialog.
  const openForm = useCallback((v?: string) => openConsultation({ email: v || undefined }), []);
  const openDrawer = useCallback(() => setDrawer(true), []);

  // Stable for the life of the page.
  const ctx = useMemo<FxCtx>(() => ({ openForm, openDrawer, pickInd: industryStore.pick }), [openForm, openDrawer]);

  // All motion (scroll, reveals, count-ups, offscreen pausing, pointer effects) runs outside React.
  // The industry tab is not reset here: a service page may have preset it before navigating home.
  useEffect(() => {
    if (!rootRef.current) return;
    return startHomeMotion(rootRef.current);
  }, []);

  return (
    <FxContext.Provider value={ctx}>
      <div ref={rootRef} className={"fx-root " + (paused ? "fx-still" : "")}>
        {drawer && (
          <MobileDrawer
            onClose={() => setDrawer(false)}
            onForm={() => {
              setDrawer(false);
              openForm();
            }}
            onPickInd={(i) => {
              setDrawer(false);
              industryStore.pick(i);
            }}
          />
        )}

        <div className="fx" id="top">
          <a className="fx-skip" href="#main">
            Skip to content
          </a>
          <Header drawerOpen={drawer} />
          <Body />
        </div>
      </div>
    </FxContext.Provider>
  );
}
