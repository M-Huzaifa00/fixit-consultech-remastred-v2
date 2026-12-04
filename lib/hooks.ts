"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

/* setInterval that always calls the latest callback. Pass null to stop. */
export function useInterval(cb: () => void, ms: number | null) {
  const saved = useRef(cb);
  useEffect(() => {
    saved.current = cb;
  }, [cb]);
  useEffect(() => {
    if (ms == null) return;
    const id = setInterval(() => saved.current(), ms);
    return () => clearInterval(id);
  }, [ms]);
}

/* Eases a number to `target` over `ms` (cubic ease-out). With `instant` it jumps. */
export function useTween(target: number, ms: number, instant = false) {
  const [v, setV] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const start = from.current;
    if (instant || start === target) {
      from.current = target;
      setV(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const run = (now: number) => {
      const p = Math.min(1, (now - t0) / ms);
      const e = 1 - Math.pow(1 - p, 3);
      const cur = start + (target - start) * e;
      from.current = cur;
      setV(cur);
      if (p < 1) raf = requestAnimationFrame(run);
    };
    raf = requestAnimationFrame(run);
    return () => cancelAnimationFrame(raf);
  }, [target, ms, instant]);
  return v;
}

/* Calls `onFrame` at most once per animation frame while the page scrolls or resizes,
   and once on mount. The callback receives scroll progress 0–1 and scrollY. */
export function useScrollProgress(onFrame: (progress: number, scrollY: number) => void) {
  const saved = useRef(onFrame);
  useEffect(() => {
    saved.current = onFrame;
  }, [onFrame]);
  useEffect(() => {
    const w = window;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = Math.max(1, document.documentElement.scrollHeight - w.innerHeight);
      const y = w.scrollY || 0;
      saved.current(Math.min(1, Math.max(0, y / max)), y);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    w.addEventListener("scroll", on, { passive: true });
    w.addEventListener("resize", on, { passive: true });
    return () => {
      w.removeEventListener("scroll", on);
      w.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, []);
}

/* true once the element has been at least `threshold` visible. */
export function useInView<T extends Element>(ref: RefObject<T | null>, threshold = 0.5) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    if (!("IntersectionObserver" in window)) {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      (ents) => {
        if (ents.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold, seen]);
  return seen;
}

/* Counts from 0 to `target` over `ms` once `start` turns true. */
export function useCountUp(target: number, start: boolean, ms = 1200, instant = false) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!start) return;
    if (instant) {
      setV(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const run = (now: number) => {
      const p = Math.min(1, (now - t0) / ms);
      setV(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(run);
    };
    raf = requestAnimationFrame(run);
    return () => cancelAnimationFrame(raf);
  }, [target, start, ms, instant]);
  return v;
}
