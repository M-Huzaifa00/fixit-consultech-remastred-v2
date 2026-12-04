/* Homepage motion engine.
   Started once by <FixitHome>. It never sets React state: everything is written straight
   to the DOM as classes, attributes, CSS variables or text, so scrolling and timers cause
   zero React commits.

   One passive scroll listener + one rAF loop. Each frame reads all geometry first, then writes.
   Markup contract (attributes the sections render):
     [data-header] [data-progress]                 sticky header state + reading progress
     [data-lit-words] > span                        scroll-lit statement words (.is-on)
     [data-steps] [data-step] [data-side-step] [data-pane] [data-activity] [data-ago]
     [data-step-label] [data-rail-fill] [data-close-fill] [data-close-pct]   monthly close
     .fx-rv / .fx-draw                              scroll reveals (visible by default)
     [data-countup-group] > [data-countup]          count-ups (final value is in the markup)
     [data-loop-zone]                               infinite animations pause (.fx-off) offscreen
     [data-clock-tz] (+ data-clock-hours="9-18", data-clock-days="weekdays")
       > [data-clock-time] (data-clock-label), [data-clock-state], [data-clock-dot]
                                                    office clocks, text only, every 30 s
     [data-steps][data-rail="even"]                 stepper rail filled evenly per step
     .fx-hero-v, [data-parallax]                    pointer parallax (--px / --py), desktop only
     .fx-spot .fx-mag .fx-tilt .fx-hero-v           pointer effects                          */

const ACT_AGO = ["Just now", "2h ago", "Yesterday"];

/* Show step n of the monthly close. Used by the scroll loop and by the step buttons. */
export function applyStep(sec: HTMLElement | null, n: number) {
  if (!sec || String(n) === sec.dataset.current) return;
  sec.dataset.current = String(n);
  sec.querySelectorAll<HTMLElement>("[data-step]").forEach((li, i) => {
    li.classList.toggle("is-done", i < n);
    li.classList.toggle("is-on", i === n);
    li.querySelector("button")?.setAttribute("aria-current", i === n ? "step" : "false");
  });
  sec.querySelectorAll<HTMLElement>("[data-side-step]").forEach((el, i) => {
    el.classList.toggle("is-done", i < n);
    el.classList.toggle("is-on", i === n);
  });
  sec.querySelectorAll<HTMLElement>("[data-pane]").forEach((p, i) => {
    p.hidden = i !== n; // un-hiding restarts the pane's entrance animations
  });
  const total = sec.querySelectorAll("[data-step]").length || 6;
  const label = sec.querySelector("[data-step-label]");
  if (label) textNode(label).nodeValue = `Step ${n + 1} of ${total}`;
  const rail = sec.querySelector<HTMLElement>("[data-rail-fill]");
  const fill = sec.dataset.rail === "even" ? (total > 1 ? n / (total - 1) : 1) : (n + 0.35) / (total - 0.65);
  if (rail) rail.style.transform = `scaleY(${Math.max(0, Math.min(1, fill)).toFixed(4)})`;
  const pct = Math.round(((n + 1) / total) * 100);
  const closeFill = sec.querySelector<HTMLElement>("[data-close-fill]");
  if (closeFill) closeFill.style.clipPath = `inset(0 ${100 - pct}% 0 0 round 999px)`;
  const pctEl = sec.querySelector("[data-close-pct]");
  if (pctEl) textNode(pctEl).nodeValue = pct + "%";
  // Activity feed: the newest three entries up to this step, newest first.
  sec.querySelectorAll<HTMLElement>("[data-activity]").forEach((row) => {
    const i = Number(row.dataset.activity);
    const k = n - i; // 0 = newest
    const show = k >= 0 && k < 3;
    row.hidden = !show;
    if (!show) return;
    row.style.order = String(k + 1);
    row.classList.toggle("is-old", k > 0);
    const ago = row.querySelector("[data-ago]");
    if (ago) textNode(ago).nodeValue = ACT_AGO[k];
  });
}

/* One office clock: local time, and whether it is inside working hours there.
   Hours default to 8-19 every day; a card can set data-clock-hours="9-18" data-clock-days="weekdays". */
function tickClock(card: HTMLElement, now: Date) {
  const tz = card.dataset.clockTz!;
  const [from, to] = (card.dataset.clockHours || "8-19").split("-").map(Number);
  const weekdays = card.dataset.clockDays === "weekdays";
  let time = "--:--";
  let on = false;
  try {
    time = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: tz }).format(now);
    const hr = Number(new Intl.DateTimeFormat("en-US", { hour: "numeric", hourCycle: "h23", timeZone: tz }).format(now));
    const day = new Intl.DateTimeFormat("en-US", { weekday: "short", timeZone: tz }).format(now);
    on = hr >= from && hr < to && (!weekdays || (day !== "Sat" && day !== "Sun"));
  } catch {}
  const t = card.querySelector<HTMLElement>("[data-clock-time]");
  if (t) {
    textNode(t).nodeValue = time;
    if (t.dataset.clockLabel) t.setAttribute("aria-label", t.dataset.clockLabel + ": " + time);
  }
  const st = card.querySelector<HTMLElement>("[data-clock-state]");
  if (st) {
    if (st.lastChild && st.lastChild.nodeType === 3) st.lastChild.nodeValue = on ? "Working hours" : "After hours";
    st.classList.toggle("is-off", !on);
  }
  card.querySelector("[data-clock-dot]")?.classList.toggle("is-off", !on);
}

/* Animates a number inside an element's own text node (React keeps ownership of the node). */
function textNode(el: Element): Text {
  if (el.firstChild && el.firstChild.nodeType === 3) return el.firstChild as Text;
  const t = document.createTextNode(el.textContent || "");
  el.textContent = "";
  el.appendChild(t);
  return t;
}

/* When the page last scrolled. Timed React updates (the ledger) wait until scrolling stops. */
export const motionClock = { scrollAt: 0 };

export function startHomeMotion(root: HTMLElement): () => void {
  const w = window;
  const reduce = !!w.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const off: (() => void)[] = [];

  /* ---------------- scroll loop ---------------- */
  const hdr = root.querySelector<HTMLElement>("[data-header]");
  const prog = root.querySelector<HTMLElement>("[data-progress]");
  const lit = root.querySelector<HTMLElement>("[data-lit-words]");
  const words = lit ? (Array.from(lit.children) as HTMLElement[]) : [];
  const stepsSec = root.querySelector<HTMLElement>("[data-steps]");
  const stepEls = stepsSec ? Array.from(stepsSec.querySelectorAll<HTMLElement>("[data-step]")) : [];
  let scrolled: boolean | null = null;
  let lastProg = -1;
  let litN = -1;
  let raf = 0;

  const frame = () => {
    raf = 0;
    // ---- read ----
    const vh = w.innerHeight;
    const y = w.scrollY || 0;
    const max = Math.max(1, document.documentElement.scrollHeight - vh);
    let n = -1;
    if (lit && !reduce) {
      const r = lit.getBoundingClientRect();
      const p = (vh * 0.85 - r.top) / (r.height + vh * 0.35);
      n = Math.max(0, Math.min(words.length, Math.round(p * words.length)));
    }
    let cur = -1;
    if (stepEls.length) {
      const mid = vh * 0.5;
      for (let i = 0; i < stepEls.length; i++) if (stepEls[i].getBoundingClientRect().top < mid) cur = i;
      if (cur < 0) cur = 0;
    }
    // ---- write ----
    const pg = Math.min(1, Math.max(0, y / max));
    if (prog && Math.abs(pg - lastProg) > 0.0004) {
      prog.style.setProperty("--prog", pg.toFixed(4));
      lastProg = pg;
    }
    const sc = y > 24;
    if (hdr && sc !== scrolled) {
      hdr.classList.toggle("is-s", sc);
      scrolled = sc;
    }
    if (n >= 0 && n !== litN) {
      for (let i = 0; i < words.length; i++) {
        const on = i < n;
        if (words[i].classList.contains("is-on") !== on) words[i].classList.toggle("is-on", on);
      }
      litN = n;
    }
    if (cur >= 0) applyStep(stepsSec, cur);
  };
  const schedule = () => {
    motionClock.scrollAt = performance.now();
    if (!raf) raf = requestAnimationFrame(frame);
  };
  frame();
  w.addEventListener("scroll", schedule, { passive: true });
  w.addEventListener("resize", schedule, { passive: true });
  off.push(() => {
    w.removeEventListener("scroll", schedule);
    w.removeEventListener("resize", schedule);
    cancelAnimationFrame(raf);
  });

  const hasIO = "IntersectionObserver" in w;

  /* ---------------- reveals: only elements that start below the fold animate in ---------------- */
  if (hasIO && !reduce) {
    const io = new IntersectionObserver(
      (ents) => {
        for (const en of ents) {
          if (!en.isIntersecting) continue;
          en.target.classList.add(en.target.classList.contains("fx-rv") ? "fx-go" : "fx-in");
          io.unobserve(en.target);
        }
      },
      { threshold: 0, rootMargin: "0px 0px 12% 0px" }
    );
    const vh = w.innerHeight;
    root.querySelectorAll(".fx-rv, .fx-draw").forEach((el) => {
      if (el.getBoundingClientRect().top > vh * 1.12) io.observe(el);
      else if (el.classList.contains("fx-draw")) el.classList.add("fx-in");
    });
    off.push(() => io.disconnect());
  } else {
    root.querySelectorAll(".fx-draw").forEach((el) => el.classList.add("fx-in"));
  }

  /* ---------------- loops pause while offscreen ---------------- */
  if (hasIO) {
    const io = new IntersectionObserver(
      (ents) => {
        for (const en of ents) en.target.classList.toggle("fx-off", !en.isIntersecting);
      },
      { rootMargin: "200px 0px" }
    );
    root.querySelectorAll("[data-loop-zone]").forEach((el) => io.observe(el));
    off.push(() => io.disconnect());
  }
  // ...and while the tab is hidden.
  const onVis = () => root.classList.toggle("fx-tab-off", document.hidden);
  onVis();
  document.addEventListener("visibilitychange", onVis);
  off.push(() => document.removeEventListener("visibilitychange", onVis));

  /* ---------------- office clocks (text only, no re-render) ---------------- */
  const clocks = Array.from(root.querySelectorAll<HTMLElement>("[data-clock-tz]"));
  if (clocks.length) {
    const tickClocks = () => {
      const now = new Date();
      for (const card of clocks) tickClock(card, now);
    };
    tickClocks();
    const id = setInterval(() => {
      if (!document.hidden) tickClocks();
    }, 30000);
    const onShow = () => {
      if (!document.hidden) tickClocks();
    };
    document.addEventListener("visibilitychange", onShow);
    off.push(() => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", onShow);
    });
  }

  /* ---------------- count-ups (text only, no re-render) ---------------- */
  if (hasIO && !reduce) {
    let cr = 0;
    const io = new IntersectionObserver(
      (ents) => {
        for (const en of ents) {
          if (!en.isIntersecting || en.intersectionRatio < 0.5) continue;
          io.unobserve(en.target);
          const items = Array.from(en.target.querySelectorAll<HTMLElement>("[data-countup]")).map((el) => ({
            node: textNode(el),
            to: Number(el.dataset.countup),
            pre: el.dataset.prefix || "",
            suf: el.dataset.suffix || "",
            dec: Number(el.dataset.decimals || 0),
          }));
          const st = performance.now();
          const run = (now: number) => {
            const p = Math.min(1, (now - st) / 1200);
            const e = 1 - Math.pow(1 - p, 3);
            for (const it of items) it.node.nodeValue = it.pre + (it.to * e).toFixed(it.dec) + it.suf;
            cr = p < 1 ? requestAnimationFrame(run) : 0;
          };
          cr = requestAnimationFrame(run);
        }
      },
      { threshold: [0, 0.5, 1] }
    );
    root.querySelectorAll("[data-countup-group]").forEach((el) => io.observe(el));
    off.push(() => {
      io.disconnect();
      cancelAnimationFrame(cr);
      // leave the real values in place
      root.querySelectorAll<HTMLElement>("[data-countup]").forEach((el) => {
        textNode(el).nodeValue = (el.dataset.prefix || "") + Number(el.dataset.countup).toFixed(Number(el.dataset.decimals || 0)) + (el.dataset.suffix || "");
      });
    });
  }

  /* ---------------- pointer: spotlight, magnetic buttons, tilt, hero parallax ---------------- */
  let lastMag: HTMLElement | null = null;
  let lastTilt: HTMLElement | null = null;
  let hv: HTMLElement | null = null;
  let praf = 0;
  let pending: PointerEvent | null = null;
  const apply = () => {
    praf = 0;
    const e = pending;
    pending = null;
    if (!e) return;
    const t = e.target as HTMLElement | null;
    if (!t || !t.closest) return;
    const fine = e.pointerType !== "touch";
    const sp = t.closest<HTMLElement>(".fx-spot");
    const mg = !reduce && fine ? t.closest<HTMLElement>(".fx-mag") : null;
    const tl = !reduce && fine && w.innerWidth > 1100 ? t.closest<HTMLElement>(".fx-tilt") : null;
    if (!hv || !hv.isConnected) hv = root.querySelector<HTMLElement>(".fx-hero-v, [data-parallax]");
    // read
    const spR = sp?.getBoundingClientRect();
    const mgR = mg?.getBoundingClientRect();
    const tlR = tl?.getBoundingClientRect();
    const hvR = !reduce && fine && w.innerWidth > 1100 && hv ? hv.getBoundingClientRect() : null;
    // write
    if (sp && spR) {
      sp.style.setProperty("--mx", e.clientX - spR.left + "px");
      sp.style.setProperty("--my", e.clientY - spR.top + "px");
    }
    if (lastMag && lastMag !== mg) {
      lastMag.style.setProperty("--tx", "0px");
      lastMag.style.setProperty("--ty", "0px");
    }
    if (mg && mgR) {
      const dx = (e.clientX - (mgR.left + mgR.width / 2)) / (mgR.width / 2);
      const dy = (e.clientY - (mgR.top + mgR.height / 2)) / (mgR.height / 2);
      mg.style.setProperty("--tx", (Math.max(-1, Math.min(1, dx)) * 6).toFixed(1) + "px");
      mg.style.setProperty("--ty", (Math.max(-1, Math.min(1, dy)) * 4).toFixed(1) + "px");
    }
    lastMag = mg;
    if (lastTilt && lastTilt !== tl) {
      lastTilt.style.setProperty("--rx", "0deg");
      lastTilt.style.setProperty("--ry", "0deg");
    }
    if (tl && tlR) {
      const dx = (e.clientX - tlR.left) / tlR.width - 0.5;
      const dy = (e.clientY - tlR.top) / tlR.height - 0.5;
      tl.style.setProperty("--rx", (-dy * 5).toFixed(2) + "deg");
      tl.style.setProperty("--ry", (dx * 6).toFixed(2) + "deg");
    }
    lastTilt = tl;
    if (hv && hvR && hvR.bottom > 0 && hvR.top < w.innerHeight) {
      hv.style.setProperty("--px", (e.clientX / w.innerWidth - 0.5).toFixed(3));
      hv.style.setProperty("--py", (e.clientY / w.innerHeight - 0.5).toFixed(3));
    }
  };
  const onMove = (e: PointerEvent) => {
    pending = e;
    if (!praf) praf = requestAnimationFrame(apply);
  };
  document.addEventListener("pointermove", onMove, { passive: true });
  off.push(() => {
    document.removeEventListener("pointermove", onMove);
    cancelAnimationFrame(praf);
  });

  return () => off.forEach((f) => f());
}
