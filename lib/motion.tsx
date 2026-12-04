"use client";

import { createContext, useCallback, useContext, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";

/* Site-wide "Pause motion" switch. The provider sits in the root layout, so a
   pause set on the homepage still holds after moving to a service page. */
type MotionCtx = { paused: boolean; togglePaused: () => void; setPaused: (v: boolean) => void };

const Ctx = createContext<MotionCtx>({ paused: false, togglePaused: () => {}, setPaused: () => {} });

export function MotionProvider({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false);
  const togglePaused = useCallback(() => setPaused((p) => !p), []);
  const value = useMemo(() => ({ paused, togglePaused, setPaused }), [paused, togglePaused]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useMotionPaused() {
  return useContext(Ctx);
}

/* prefers-reduced-motion, kept live if the OS setting changes. false on the server. */
const RM = "(prefers-reduced-motion: reduce)";
function subscribeRM(cb: () => void) {
  const mq = window.matchMedia?.(RM);
  mq?.addEventListener?.("change", cb);
  return () => mq?.removeEventListener?.("change", cb);
}
export function useReducedMotion() {
  return useSyncExternalStore(
    subscribeRM,
    () => !!window.matchMedia?.(RM).matches,
    () => false
  );
}
